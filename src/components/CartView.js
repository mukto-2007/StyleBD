"use client";
import Pic from "@/components/Pic";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { cartText } from "@/lib/cartText";

export default function CartView() {
  const { lang } = useLang();
  const c = cartText[lang].cart;
  const { lines, subtotal, ready, setQty, removeItem } = useCart();

  if (!ready) return null;

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-6xl">🛒</p>
        <p className="mt-4 text-gray-600">{c.empty}</p>
        <Link href="/shop" className="mt-6 inline-block rounded bg-brand-black px-6 py-3 text-brand-white hover:bg-brand-gold hover:text-brand-black">
          {c.shop}
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-5 text-3xl font-bold">
        {c.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      <div className="space-y-3">
        {lines.map((l) => (
          <div key={l.key} className="flex gap-3 rounded-lg border border-gray-200 p-3">
            <Link href={`/product/${l.id}`} className="flex h-20 w-20 shrink-0 items-center justify-center rounded bg-gray-100 text-4xl">
              <Pic src={l.product.images?.[0] || l.product.emoji} />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{l.product.name[lang]}</p>
              <p className="mt-0.5 text-xs text-gray-500">
                {c.size}: {l.size} · {c.color}: {l.product.colors[l.colorIdx][lang]}
              </p>
              <p className="mt-1 font-bold">৳{l.product.price * l.qty}</p>

              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => setQty(l.key, l.qty - 1)}
                  disabled={l.qty <= 1}
                  className="h-8 w-8 rounded border border-gray-300 disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-6 text-center">{l.qty}</span>
                <button
                  onClick={() => setQty(l.key, l.qty + 1)}
                  disabled={l.qty >= l.product.stock}
                  className="h-8 w-8 rounded border border-gray-300 disabled:opacity-40"
                >
                  +
                </button>
                {l.qty >= l.product.stock && (
                  <span className="text-xs text-orange-600">{c.max(l.product.stock)}</span>
                )}
                <button onClick={() => removeItem(l.key)} className="ml-auto text-sm text-red-600 underline">
                  {c.remove}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-gray-50 p-4">
        <div className="flex justify-between">
          <span>{c.subtotal}</span>
          <b>৳{subtotal}</b>
        </div>
        <p className="mt-1 text-xs text-gray-500">
          {c.delivery}: {c.deliveryNote}
        </p>
        <Link href="/checkout" className="mt-4 block rounded bg-brand-gold py-3 text-center font-semibold text-brand-black hover:opacity-90">
          {c.checkout}
        </Link>
        <Link href="/shop" className="mt-3 block text-center text-sm text-gray-600 hover:text-brand-gold">
          {c.continue}
        </Link>
      </div>
    </section>
  );
}
