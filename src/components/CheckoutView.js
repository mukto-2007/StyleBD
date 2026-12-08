"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { cartText } from "@/lib/cartText";
import { authText } from "@/lib/authText";
import { payText } from "@/lib/payText";
import { DELIVERY } from "@/lib/config";
import PaymentBox from "@/components/PaymentBox";

// bKash/Nagad নম্বর আসে .env.local থেকে
const numbers = {
  bkash: process.env.NEXT_PUBLIC_BKASH_NUMBER,
  nagad: process.env.NEXT_PUBLIC_NAGAD_NUMBER,
};

// বাংলা অঙ্ক ইংরেজি করে, স্পেস/হাইফেন/+880 সরিয়ে ফোন নম্বর ঠিক করা
function cleanPhone(v) {
  return v
    .replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d))
    .replace(/[\s-]/g, "")
    .replace(/^\+?880/, "0");
}

export default function CheckoutView() {
  const { lang } = useLang();
  const t = cartText[lang];
  const c = t.checkout;
  const o = authText[lang].order;
  const pay = payText[lang];
  const { lines: cartLines, ready, clear, directLine, clearDirect } = useCart();
  const params = useSearchParams();
  const buyMode = params.get("buy") === "now" && !!directLine; // এখনই কিনুন: শুধু একটা পণ্য
  const lines = buyMode ? [directLine] : cartLines;
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  const { user } = useAuth();

  const [form, setForm] = useState({ name: "", phone: "", area: "dhaka", address: "", note: "" });
  const [method, setMethod] = useState("cod");
  const [trx, setTrx] = useState("");
  const [sender, setSender] = useState("");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [serverErr, setServerErr] = useState("");
  const [done, setDone] = useState(null); // অর্ডার সফল হলে { orderNo, total, method }

  // লগইন করা থাকলে নাম ও ফোন আগে থেকে বসানো
  useEffect(() => {
    if (user) {
      setForm((f) => ({ ...f, name: f.name || user.name, phone: f.phone || user.phone }));
    }
  }, [user]);

  // অর্ডার সফল হলে ধন্যবাদের পর্দা
  if (done) {
    return (
      <section className="mx-auto max-w-xl px-4 py-12 text-center">
        <p className="text-6xl">🎉</p>
        <h1 className="mt-4 text-2xl font-bold text-green-800">{o.okTitle}</h1>
        <p className="mt-4 text-gray-600">{o.orderNo}</p>
        <p className="text-2xl font-bold tracking-wide">{done.orderNo}</p>
        <p className="mt-2 text-lg">{t.cart.total}: ৳{done.total}</p>
        <p className="mt-4 text-sm text-gray-600">
          {done.method === "cod" ? pay.doneCod : pay.doneMobile}
        </p>
        <div className="mt-6 flex flex-col gap-3">
          {user && (
            <Link href="/account" className="rounded bg-brand-gold py-3 font-semibold text-brand-black">
              {o.viewOrders}
            </Link>
          )}
          <Link href="/shop" className="rounded border border-brand-black py-3">
            {o.continue}
          </Link>
        </div>
      </section>
    );
  }

  if (!ready) return null;

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-gray-600">{c.empty}</p>
        <Link href="/shop" className="mt-6 inline-block rounded bg-brand-black px-6 py-3 text-brand-white hover:bg-brand-gold hover:text-brand-black">
          {t.cart.shop}
        </Link>
      </section>
    );
  }

  const fee = DELIVERY[form.area];
  const total = subtotal + fee;

  function change(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  // যাচাই করে অর্ডার সার্ভারে পাঠানো। দাম সার্ভার নিজে আবার হিসাব করে।
  async function submit(e) {
    e.preventDefault();
    setServerErr("");
    const err = {};
    if (form.name.trim().length < 3) err.name = c.errName;
    if (!/^01[3-9]\d{8}$/.test(cleanPhone(form.phone))) err.phone = c.errPhone;
    if (form.address.trim().length < 10) err.address = c.errAddress;
    if (method !== "cod") {
      if (!numbers[method]) {
        setErrors(err);
        setServerErr(pay.errNumber);
        return;
      }
      if (!/^[A-Z0-9]{8,14}$/.test(trx.trim().toUpperCase())) err.trx = pay.errTrx;
      if (!/^01[3-9]\d{8}$/.test(cleanPhone(sender))) err.sender = pay.errSender;
    }
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: cleanPhone(form.phone),
          area: form.area,
          address: form.address.trim(),
          note: form.note.trim(),
          method,
          trxId: trx.trim(),
          sender: cleanPhone(sender),
          items: lines.map((l) => ({ id: l.id, size: l.size, colorIdx: l.colorIdx, qty: l.qty })),
        }),
      });
      const d = await res.json().catch(() => ({}));
      if (res.ok) {
        setDone({ orderNo: d.orderNo, total: d.total, method: d.method });
        if (buyMode) clearDirect(); else clear(); // যা কেনা হলো শুধু সেটাই সরানো
      } else {
        const map = {
          stock: o.errStock,
          items: o.errStock,
          trxUsed: pay.errUsed,
          trx: pay.errTrx,
          sender: pay.errSender,
        };
        setServerErr(map[d.error] || o.errServer);
      }
    } catch {
      setServerErr(o.errServer);
    }
    setBusy(false);
  }

  const input = (bad) =>
    "mt-1 w-full rounded border px-3 py-2 " + (bad ? "border-red-500" : "border-gray-300");

  const summary = (
    <div className="rounded-lg bg-gray-50 p-4">
      <h2 className="mb-3 text-lg font-bold">{c.summary}</h2>
      <div className="space-y-2 text-sm">
        {lines.map((l) => (
          <div key={l.key} className="flex justify-between gap-3">
            <span className="min-w-0">
              {l.product.name[lang]} ({l.size}, {l.product.colors[l.colorIdx][lang]}) × {l.qty}
            </span>
            <span className="shrink-0">৳{l.product.price * l.qty}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1 border-t pt-3 text-sm">
        <div className="flex justify-between"><span>{t.cart.subtotal}</span><span>৳{subtotal}</span></div>
        <div className="flex justify-between"><span>{t.cart.delivery}</span><span>৳{fee}</span></div>
        <div className="flex justify-between text-base font-bold"><span>{t.cart.total}</span><span>৳{total}</span></div>
      </div>
    </div>
  );

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <Link href="/cart" className="text-sm text-gray-500 hover:text-brand-gold">{c.back}</Link>
      <h1 className="mb-5 mt-2 text-3xl font-bold">
        {c.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={submit} noValidate className="space-y-4">
          <h2 className="text-lg font-bold">{c.info}</h2>

          <label className="block text-sm">
            {c.name}
            <input value={form.name} onChange={change("name")} className={input(errors.name)} />
            {errors.name && <span className="text-xs text-red-600">{errors.name}</span>}
          </label>

          <label className="block text-sm">
            {c.phone}
            <input
              value={form.phone}
              onChange={change("phone")}
              inputMode="tel"
              placeholder={c.phoneHint}
              className={input(errors.phone)}
            />
            {errors.phone && <span className="text-xs text-red-600">{errors.phone}</span>}
          </label>

          <label className="block text-sm">
            {c.area}
            <select value={form.area} onChange={change("area")} className={input(false)}>
              <option value="dhaka">{c.dhaka} (৳{DELIVERY.dhaka})</option>
              <option value="outside">{c.outside} (৳{DELIVERY.outside})</option>
            </select>
          </label>

          <label className="block text-sm">
            {c.address}
            <textarea
              value={form.address}
              onChange={change("address")}
              rows={3}
              placeholder={c.addressHint}
              className={input(errors.address)}
            />
            {errors.address && <span className="text-xs text-red-600">{errors.address}</span>}
          </label>

          <label className="block text-sm">
            {c.note}
            <textarea value={form.note} onChange={change("note")} rows={2} className={input(false)} />
          </label>

          <PaymentBox
            method={method}
            setMethod={setMethod}
            trx={trx}
            setTrx={setTrx}
            sender={sender}
            setSender={setSender}
            total={total}
            numbers={numbers}
            errors={errors}
          />

          {serverErr && <p className="text-sm text-red-600">{serverErr}</p>}

          <button disabled={busy} className="w-full rounded bg-brand-gold py-3 font-semibold text-brand-black hover:opacity-90 disabled:opacity-50">
            {busy ? o.placing : c.placeOrder}
          </button>
        </form>

        <div>{summary}</div>
      </div>
    </section>
  );
}
