"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const taka = (n) => "৳" + Number(n || 0).toLocaleString("en-IN");

const PERIODS = [
  { k: "today", label: "আজ" },
  { k: "d7", label: "গত ৭ দিন" },
  { k: "d30", label: "গত ৩০ দিন" },
  { k: "all", label: "সব মিলিয়ে" },
];

export default function AdminReport() {
  const { user, loading } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.role !== "admin") return;
    fetch("/api/admin/report")
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => {
        if (!ok) throw new Error("x");
        setData(d);
      })
      .catch(() => setError("রিপোর্ট আনা যায়নি।"));
  }, [user]);

  if (loading) return <p className="px-4 py-16 text-center text-gray-500">লোড হচ্ছে...</p>;
  if (!user) {
    return (
      <section className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-gray-600">আগে লগইন করুন।</p>
        <Link href="/login" className="mt-5 inline-block rounded bg-brand-black px-6 py-3 text-brand-white">
          লগইন
        </Link>
      </section>
    );
  }
  if (user.role !== "admin") {
    return <p className="px-4 py-16 text-center text-gray-600">এই পেজ শুধু অ্যাডমিনের জন্য।</p>;
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold">
        বিক্রির রিপোর্ট
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      {!data && !error && <p className="text-gray-500">লোড হচ্ছে...</p>}

      {data && (
        <>
          {/* জরুরি কাজ */}
          <div className="grid grid-cols-2 gap-3">
            <Link href="/admin" className="rounded-lg border border-orange-300 bg-orange-50 p-3 text-sm">
              <p className="text-2xl font-bold text-orange-700">{data.alerts.pending}</p>
              <p>অপেক্ষমান অর্ডার</p>
            </Link>
            <Link href="/admin" className="rounded-lg border border-orange-300 bg-orange-50 p-3 text-sm">
              <p className="text-2xl font-bold text-orange-700">{data.alerts.to_verify}</p>
              <p>পেমেন্ট যাচাই বাকি</p>
            </Link>
          </div>

          {/* বিক্রি */}
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {PERIODS.map((p) => (
              <div key={p.k} className="rounded-lg border border-gray-200 p-3">
                <p className="text-xs text-gray-500">{p.label}</p>
                <p className="mt-1 text-xl font-bold">{taka(data.sales[`${p.k}_sales`])}</p>
                <p className="text-xs text-gray-600">{data.sales[`${p.k}_orders`]}টি অর্ডার</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            বিক্রির হিসাবে বাতিল ছাড়া সব অর্ডার ধরা হয়েছে (ডেলিভারি চার্জসহ), পেমেন্ট নিশ্চিত হোক বা না হোক।
          </p>

          {/* সবচেয়ে বেশি বিক্রি */}
          <h2 className="mb-2 mt-8 text-xl font-bold">সবচেয়ে বেশি বিক্রি হওয়া পণ্য</h2>
          {data.top.length === 0 ? (
            <p className="text-sm text-gray-500">এখনও কোনো বিক্রি নেই।</p>
          ) : (
            <ol className="space-y-2">
              {data.top.map((t, i) => (
                <li key={t.product_id} className="flex items-center justify-between gap-3 rounded border border-gray-200 p-3 text-sm">
                  <span>
                    <b>{i + 1}.</b> {t.name}
                  </span>
                  <span className="shrink-0 text-right">
                    {t.qty}টি · {taka(t.revenue)}
                  </span>
                </li>
              ))}
            </ol>
          )}

          {/* কম স্টক */}
          <h2 className="mb-2 mt-8 text-xl font-bold">স্টক কমে আসা পণ্য (৫ বা কম)</h2>
          {data.low.length === 0 ? (
            <p className="text-sm text-green-700">সব পণ্যের স্টক ঠিক আছে।</p>
          ) : (
            <ul className="space-y-2">
              {data.low.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 rounded border border-gray-200 p-3 text-sm">
                  <span>{p.name}</span>
                  <span className={p.stock === 0 ? "font-bold text-red-600" : "font-bold text-orange-600"}>
                    {p.stock === 0 ? "স্টক শেষ" : `${p.stock}টি বাকি`}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/admin/products" className="mt-3 inline-block text-sm underline">
            পণ্যের স্টক বদলান →
          </Link>
        </>
      )}
    </section>
  );
}
