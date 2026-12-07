"use client";
import { useLang } from "@/context/LanguageContext";

export default function ProductCard({ p }) {
  const { lang, t } = useLang();
  // ছাড়ের শতকরা হিসাব
  const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:shadow-lg">
      {discount > 0 && (
        <span className="absolute left-2 top-2 z-10 rounded bg-brand-gold px-2 py-0.5 text-xs font-bold text-brand-black">
          -{discount}%
        </span>
      )}
      <div className="flex h-40 items-center justify-center bg-gray-100 text-6xl transition group-hover:scale-110">
        {p.emoji}
      </div>
      <div className="p-3">
        <p className="truncate font-medium">{p.name[lang]}</p>
        <p className="mt-1">
          <span className="font-bold">৳{p.price}</span>
          {p.oldPrice && <span className="ml-2 text-sm text-gray-400 line-through">৳{p.oldPrice}</span>}
        </p>
        {/* কার্টের কাজ Phase 3-এ যুক্ত হবে */}
        <button className="mt-3 w-full rounded bg-brand-black py-2 text-sm text-brand-white transition hover:bg-brand-gold hover:text-brand-black">
          {t.addToCart}
        </button>
      </div>
    </div>
  );
}
