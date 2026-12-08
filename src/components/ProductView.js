"use client";
import Pic from "@/components/Pic";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/context/ProductsContext";
import { shopText } from "@/lib/shopText";
import { cartText } from "@/lib/cartText";

export default function ProductView({ id }) {
  const { lang } = useLang();
  const { products } = useProducts();
  const s = shopText[lang];
  const c = cartText[lang];
  const router = useRouter();
  const { addItem, buyNow } = useCart();
  const p = products.find((x) => x.id === id);

  const [img, setImg] = useState(0);
  const [size, setSize] = useState("");
  const [color, setColor] = useState(0);
  const [msg, setMsg] = useState(null); // { ok: true/false, text }

  if (!p) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <p>{s.notFound}</p>
        <Link href="/shop" className="mt-4 inline-block underline">{s.back}</Link>
      </section>
    );
  }

  const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
  const out = p.stock === 0;

  // mode: "cart" = কার্টে যোগ, "buy" = যোগ করে সরাসরি চেকআউটে
  function act(mode) {
    if (out) return;
    if (!size) {
      setMsg({ ok: false, text: s.chooseSize });
      return;
    }
    if (mode === "buy") {
      buyNow({ id: p.id, size, colorIdx: color });
      router.push("/checkout?buy=now");
    } else {
      addItem({ id: p.id, size, colorIdx: color });
      setMsg({ ok: true, text: c.added });
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/shop" className="text-sm text-gray-500 hover:text-brand-gold">{s.back}</Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        {/* ছবির অংশ */}
        <div>
          <div className="relative flex h-72 items-center justify-center rounded-lg bg-gray-100 text-8xl md:h-96">
            {discount > 0 && (
              <span className="absolute left-3 top-3 rounded bg-brand-gold px-2 py-0.5 text-sm font-bold text-brand-black">
                -{discount}%
              </span>
            )}
            <Pic src={p.images[img]} />
          </div>
          <div className="mt-3 flex gap-3">
            {p.images.map((im, i) => (
              <button
                key={i}
                onClick={() => setImg(i)}
                className={
                  "flex h-16 w-16 items-center justify-center rounded border-2 bg-gray-100 text-3xl " +
                  (img === i ? "border-brand-gold" : "border-transparent")
                }
              >
                <Pic src={im} />
              </button>
            ))}
          </div>
        </div>

        {/* তথ্যের অংশ */}
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{p.name[lang]}</h1>

          <p className="mt-3 text-2xl">
            <span className="font-bold">৳{p.price}</span>
            {p.oldPrice && <span className="ml-3 text-base text-gray-400 line-through">৳{p.oldPrice}</span>}
          </p>

          <p className="mt-2 text-sm">
            {out ? (
              <span className="font-semibold text-red-600">{s.soldOut}</span>
            ) : p.stock <= 10 ? (
              <span className="font-semibold text-orange-600">{s.lowStock(p.stock)}</span>
            ) : (
              <span className="font-semibold text-green-700">{s.inStock}</span>
            )}
          </p>

          <p className="mt-4 text-gray-600">{p.desc[lang]}</p>

          <p className="mt-5 text-sm font-semibold">{s.size}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.sizes.map((z) => (
              <button
                key={z}
                onClick={() => { setSize(z); setMsg(null); }}
                className={
                  "min-w-12 rounded border px-3 py-2 text-sm " +
                  (size === z ? "border-brand-black bg-brand-black text-brand-white" : "border-gray-300 hover:border-brand-gold")
                }
              >
                {z}
              </button>
            ))}
          </div>

          <p className="mt-5 text-sm font-semibold">
            {s.color}: <span className="font-normal">{p.colors[color][lang]}</span>
          </p>
          <div className="mt-2 flex gap-3">
            {p.colors.map((col, i) => (
              <button
                key={i}
                onClick={() => setColor(i)}
                aria-label={col[lang]}
                style={{ background: col.hex }}
                className={
                  "h-9 w-9 rounded-full border-2 " +
                  (color === i ? "border-brand-gold ring-2 ring-brand-gold" : "border-gray-300")
                }
              />
            ))}
          </div>

          <div className="mt-7 flex gap-3">
            <button
              onClick={() => act("cart")}
              disabled={out}
              className="flex-1 rounded border border-brand-black py-3 font-semibold transition hover:bg-brand-black hover:text-brand-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {s.addToCart}
            </button>
            <button
              onClick={() => act("buy")}
              disabled={out}
              className="flex-1 rounded bg-brand-gold py-3 font-semibold text-brand-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {s.buyNow}
            </button>
          </div>

          {msg && (
            <p className={"mt-3 text-sm " + (msg.ok ? "text-green-700" : "text-red-600")}>
              {msg.text}
              {msg.ok && (
                <Link href="/cart" className="ml-2 font-semibold underline">{c.viewCart}</Link>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
