"use client";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { useProducts } from "@/context/ProductsContext";

export default function Categories() {
  const { lang, t } = useLang();
  const { categories } = useProducts();
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="mb-5 text-2xl font-bold">
        {t.categories.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h2>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {categories.map((c) => (
          <Link
            key={c.key}
            href={`/shop?cat=${c.key}`}
            className="flex flex-col items-center rounded-lg border border-gray-200 py-4 transition hover:border-brand-gold hover:shadow"
          >
            <span className="text-3xl">{c.icon}</span>
            <span className="mt-2 text-center text-xs md:text-sm">{c[lang]}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
