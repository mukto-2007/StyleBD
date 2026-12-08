"use client";
import Pic from "@/components/Pic";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { shopText } from "@/lib/shopText";

export default function ProductCard({ p }) {
  const { lang } = useLang();
  const s = shopText[lang];
  const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
  const out = p.stock === 0;

  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:shadow-lg">
      {discount > 0 && (
        <span className="absolute left-2 top-2 z-10 rounded bg-brand-gold px-2 py-0.5 text-xs font-bold text-brand-black">
          -{discount}%
        </span>
      )}
      {out && (
        <span className="absolute right-2 top-2 z-10 rounded bg-gray-800 px-2 py-0.5 text-xs text-white">
          {s.soldOut}
        </span>
      )}
      <Link href={`/product/${p.id}`} className="flex h-40 items-center justify-center bg-gray-100 text-6xl transition group-hover:scale-110">
        <Pic src={p.images?.[0] || p.emoji} />
      </Link>
      <div className="p-3">
        <Link href={`/product/${p.id}`} className="block truncate font-medium">{p.name[lang]}</Link>
        <p className="mt-1">
          <span className="font-bold">৳{p.price}</span>
          {p.oldPrice && <span className="ml-2 text-sm text-gray-400 line-through">৳{p.oldPrice}</span>}
        </p>
        <Link
          href={`/product/${p.id}`}
          className="mt-3 block w-full rounded bg-brand-black py-2 text-center text-sm text-brand-white transition hover:bg-brand-gold hover:text-brand-black"
        >
          {s.view}
        </Link>
      </div>
    </div>
  );
}
