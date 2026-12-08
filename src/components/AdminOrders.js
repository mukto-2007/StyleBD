"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const STATUS = {
  pending: "অপেক্ষমান",
  confirmed: "নিশ্চিত",
  shipped: "পাঠানো হয়েছে",
  delivered: "পৌঁছেছে",
  cancelled: "বাতিল",
};
const PAY = {
  unpaid: "ডেলিভারিতে পরিশোধ",
  submitted: "যাচাই অপেক্ষমান",
  verified: "পেমেন্ট নিশ্চিত",
  rejected: "পেমেন্ট গৃহীত হয়নি",
};
const METHOD = { cod: "ক্যাশ অন ডেলিভারি", bkash: "bKash", nagad: "Nagad" };
const AREA = { dhaka: "ঢাকার ভেতরে", outside: "ঢাকার বাইরে" };

export default function AdminOrders() {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState(null);
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    const q = filter === "all" ? "" : `?status=${filter}`;
    try {
      const r = await fetch("/api/admin/orders" + q);
      const d = await r.json();
      if (!r.ok) {
        setError("অর্ডার আনা যায়নি।");
        setOrders([]);
        return;
      }
      setOrders(d.orders);
    } catch {
      setError("অর্ডার আনা যায়নি।");
      setOrders([]);
    }
  }, [filter]);

  useEffect(() => {
    if (user && user.role === "admin") load();
  }, [user, load]);

  async function update(o, patch) {
    if (patch.status === "cancelled") {
      const warn =
        o.payment_status === "verified"
          ? "\n\nপেমেন্ট নিশ্চিত করা আছে, টাকা ফেরত আপনাকে নিজে দিতে হবে।"
          : "";
      if (!window.confirm(`অর্ডার ${o.order_no} বাতিল করবেন? স্টক ফিরে আসবে এবং এটা আর বদলানো যাবে না।${warn}`)) return;
    }
    setBusyId(o.id);
    try {
      const r = await fetch(`/api/admin/orders/${o.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) {
        window.alert(d.error === "locked" ? "বাতিল অর্ডার আর বদলানো যায় না।" : "বদলানো যায়নি।");
      }
    } catch {
      window.alert("বদলানো যায়নি।");
    }
    setBusyId(null);
    load();
  }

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

  const chip = (active) =>
    "whitespace-nowrap rounded-full border px-4 py-1.5 text-sm " +
    (active ? "border-brand-black bg-brand-black text-brand-white" : "border-gray-300");

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold">
        অর্ডার ম্যানেজমেন্ট
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <button onClick={() => setFilter("all")} className={chip(filter === "all")}>সব</button>
        {Object.keys(STATUS).map((k) => (
          <button key={k} onClick={() => setFilter(k)} className={chip(filter === k)}>
            {STATUS[k]}
          </button>
        ))}
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {orders === null ? (
        <p className="mt-6 text-gray-500">লোড হচ্ছে...</p>
      ) : orders.length === 0 ? (
        <p className="mt-6 text-gray-500">কোনো অর্ডার নেই।</p>
      ) : (
        <div className="mt-4 space-y-4">
          {orders.map((o) => {
            const cancelled = o.status === "cancelled";
            const busy = busyId === o.id;
            return (
              <div key={o.id} className="rounded-lg border border-gray-200 p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold">{o.order_no}</span>
                  <span className="rounded-full bg-brand-gold px-3 py-0.5 text-xs font-bold text-brand-black">
                    {STATUS[o.status] || o.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  {new Date(o.created_at).toLocaleString("bn-BD")}
                </p>

                <div className="mt-3 rounded bg-gray-50 p-3">
                  <p className="font-semibold">{o.customer_name}</p>
                  <p>
                    <a href={`tel:${o.phone}`} className="underline">{o.phone}</a>
                    {" · "}
                    {AREA[o.area] || o.area}
                  </p>
                  <p className="text-gray-600">{o.address}</p>
                  {o.note && <p className="mt-1 text-gray-500">নোট: {o.note}</p>}
                </div>

                <ul className="mt-3 space-y-1">
                  {o.items.map((i, idx) => (
                    <li key={idx} className="flex justify-between gap-3">
                      <span>{i.name} ({i.size}, {i.color}) × {i.qty}</span>
                      <span>৳{i.unit_price * i.qty}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 border-t pt-2 text-right">
                  <p className="text-gray-500">সাবটোটাল ৳{o.subtotal} + ডেলিভারি ৳{o.delivery_fee}</p>
                  <p className="font-bold">মোট ৳{o.total}</p>
                </div>

                <div className="mt-3 rounded border border-gray-200 p-3">
                  <p>
                    <b>পেমেন্ট:</b> {METHOD[o.payment_method] || o.payment_method} ·{" "}
                    {PAY[o.payment_status] || o.payment_status}
                  </p>
                  {o.payment_trx_id && (
                    <p className="mt-1">
                      TrxID: <b className="tracking-wide">{o.payment_trx_id}</b>
                      <br />
                      যে নম্বর থেকে: {o.payment_sender}
                    </p>
                  )}
                  {o.payment_method !== "cod" && !cancelled && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        disabled={busy || o.payment_status === "verified"}
                        onClick={() => update(o, { paymentStatus: "verified" })}
                        className="rounded bg-green-700 px-3 py-1.5 text-white disabled:opacity-40"
                      >
                        ✓ পেমেন্ট নিশ্চিত
                      </button>
                      <button
                        disabled={busy || o.payment_status === "rejected"}
                        onClick={() => update(o, { paymentStatus: "rejected" })}
                        className="rounded bg-red-700 px-3 py-1.5 text-white disabled:opacity-40"
                      >
                        ✕ পেমেন্ট বাতিল
                      </button>
                    </div>
                  )}
                </div>

                {!cancelled && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["confirmed", "shipped", "delivered"].map((k) => (
                      <button
                        key={k}
                        disabled={busy || o.status === k}
                        onClick={() => update(o, { status: k })}
                        className="rounded border border-brand-black px-3 py-1.5 disabled:opacity-40"
                      >
                        {STATUS[k]}
                      </button>
                    ))}
                    <button
                      disabled={busy}
                      onClick={() => update(o, { status: "cancelled" })}
                      className="rounded border border-red-600 px-3 py-1.5 text-red-600 disabled:opacity-40"
                    >
                      বাতিল করুন
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
