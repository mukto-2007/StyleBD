"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const taka = (n) => "৳" + Number(n || 0).toLocaleString("en-IN");

export default function AdminCustomers() {
  const { user, loading } = useAuth();
  const [list, setList] = useState(null);
  const [q, setQ] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.role !== "admin") return;
    fetch("/api/admin/customers")
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => {
        if (!ok) throw new Error("x");
        setList(d.customers);
      })
      .catch(() => {
        setError("তালিকা আনা যায়নি।");
        setList([]);
      });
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

  const term = q.trim().toLowerCase();
  const shown = (list || []).filter(
    (c) =>
      !term ||
      c.name.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.phone.includes(term)
  );

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold">
        কাস্টমার
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="নাম, ইমেইল বা ফোন দিয়ে খুঁজুন..."
        className="w-full rounded border border-gray-300 px-3 py-2"
      />

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {list === null ? (
        <p className="mt-6 text-gray-500">লোড হচ্ছে...</p>
      ) : shown.length === 0 ? (
        <p className="mt-6 text-gray-500">কোনো কাস্টমার পাওয়া যায়নি।</p>
      ) : (
        <>
          <p className="mt-4 text-sm text-gray-500">{shown.length} জন</p>
          <div className="mt-2 space-y-3">
            {shown.map((c) => (
              <div key={c.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">
                    {c.name}
                    {c.role === "admin" && (
                      <span className="ml-2 rounded bg-brand-gold px-2 py-0.5 text-xs font-bold text-brand-black">
                        অ্যাডমিন
                      </span>
                    )}
                  </p>
                  <p className="font-bold">{taka(c.spent)}</p>
                </div>
                <p className="text-gray-600">{c.email}</p>
                <p className="text-gray-600">
                  <a href={`tel:${c.phone}`} className="underline">{c.phone}</a>
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  অর্ডার: {c.orders}টি · অ্যাকাউন্ট খুলেছেন:{" "}
                  {new Date(c.created_at).toLocaleDateString("bn-BD")}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="mt-6 text-xs text-gray-500">
        মোট টাকার হিসাবে বাতিল অর্ডার ধরা হয়নি। অ্যাকাউন্ট ছাড়া (গেস্ট) অর্ডার এই তালিকায় আসে না, তবে বিক্রির রিপোর্টে ধরা হয়।
      </p>
    </section>
  );
}
