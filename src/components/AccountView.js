"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { useProducts } from "@/context/ProductsContext";
import { authText } from "@/lib/authText";
import { payText } from "@/lib/payText";

export default function AccountView() {
  const { lang } = useLang();
  const { products } = useProducts();
  const a = authText[lang];
  const ac = a.account;
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [orders, setOrders] = useState(null);

  // লগইন থাকলে নিজের অর্ডারগুলো আনা
  useEffect(() => {
    if (!user) return;
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .catch(() => setOrders([]));
  }, [user]);

  if (loading) {
    return <p className="px-4 py-16 text-center text-gray-500">{ac.loading}</p>;
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-gray-600">{ac.pleaseLogin}</p>
        <Link href="/login" className="mt-5 inline-block rounded bg-brand-black px-6 py-3 text-brand-white hover:bg-brand-gold hover:text-brand-black">
          {a.login}
        </Link>
      </section>
    );
  }

  async function out() {
    await logout();
    router.push("/");
  }

  const date = (s) => new Date(s).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB");

  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-5 text-3xl font-bold">
        {ac.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      <div className="rounded-lg bg-gray-50 p-4 text-sm">
        <p className="text-lg font-semibold">{user.name}</p>
        <p className="mt-1 text-gray-600">{user.email}</p>
        <p className="text-gray-600">{user.phone}</p>
        <button onClick={out} className="mt-3 rounded border border-brand-black px-4 py-1.5 hover:bg-brand-black hover:text-brand-white">
          {a.logout}
        </button>
      </div>

      <h2 className="mb-3 mt-8 text-xl font-bold">{ac.orders}</h2>

      {orders === null ? (
        <p className="text-gray-500">{ac.loading}</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-500">{ac.noOrders}</p>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.order_no} className="rounded-lg border border-gray-200 p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">{o.order_no}</span>
                <span className="rounded-full bg-brand-gold px-3 py-0.5 text-xs font-bold text-brand-black">
                  {a.status[o.status] || o.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-gray-500">{date(o.created_at)}</p>
              <p className="mt-1 text-xs text-gray-600">{payText[lang].methods[o.payment_method] || o.payment_method} · {payText[lang].status[o.payment_status] || o.payment_status}</p>
              <ul className="mt-3 space-y-1">
                {o.items.map((i, idx) => {
                  const p = products.find((x) => x.id === i.product_id);
                  return (
                    <li key={idx} className="flex justify-between gap-3">
                      <span>{(p ? p.name[lang] : i.name)} ({i.size}) × {i.qty}</span>
                      <span>৳{i.unit_price * i.qty}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 border-t pt-2 text-right font-bold">
                {ac.total}: ৳{o.total}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
