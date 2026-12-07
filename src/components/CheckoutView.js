"use client";
import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { cartText } from "@/lib/cartText";
import { DELIVERY } from "@/lib/config";

// বাংলা অঙ্ক ইংরেজিতে বদলে, স্পেস/হাইফেন/+880 সরিয়ে ফোন নম্বর ঠিক করা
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
  const { lines, subtotal, ready } = useCart();

  const [form, setForm] = useState({ name: "", phone: "", area: "dhaka", address: "", note: "" });
  const [errors, setErrors] = useState({});
  const [verified, setVerified] = useState(false);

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

  // ফর্ম যাচাই। অর্ডার জমা নেওয়া Phase 4-এ যুক্ত হবে।
  function submit(e) {
    e.preventDefault();
    const err = {};
    if (form.name.trim().length < 3) err.name = c.errName;
    if (!/^01[3-9]\d{8}$/.test(cleanPhone(form.phone))) err.phone = c.errPhone;
    if (form.address.trim().length < 10) err.address = c.errAddress;
    setErrors(err);
    if (Object.keys(err).length === 0) setVerified(true);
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

  if (verified) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-lg border border-green-300 bg-green-50 p-4">
          <p className="font-bold text-green-800">{c.okTitle}</p>
          <p className="mt-1 text-sm text-green-900">{c.okDesc}</p>
        </div>
        <div className="mt-4 rounded-lg border border-gray-200 p-4 text-sm">
          <p><b>{c.name}:</b> {form.name}</p>
          <p className="mt-1"><b>{c.phone}:</b> {cleanPhone(form.phone)}</p>
          <p className="mt-1"><b>{c.area}:</b> {form.area === "dhaka" ? c.dhaka : c.outside}</p>
          <p className="mt-1"><b>{c.address}:</b> {form.address}</p>
          {form.note && <p className="mt-1"><b>{c.note}:</b> {form.note}</p>}
        </div>
        <div className="mt-4">{summary}</div>
        <button onClick={() => setVerified(false)} className="mt-4 rounded border border-brand-black px-5 py-2">
          {c.edit}
        </button>
      </section>
    );
  }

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

          <button className="w-full rounded bg-brand-gold py-3 font-semibold text-brand-black hover:opacity-90">
            {c.placeOrder}
          </button>
        </form>

        <div>{summary}</div>
      </div>
    </section>
  );
}
