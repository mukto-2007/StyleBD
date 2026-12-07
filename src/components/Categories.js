"use client";
import { useLang } from "@/context/LanguageContext";

const icons = ["👕", "👔", "👖", "🥻", "👗", "👜"];

export default function Categories() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="mb-5 text-2xl font-bold">
        {t.categories.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h2>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {t.categories.items.map((name, i) => (
          <a
            key={name}
            href="/shop"
            className="flex flex-col items-center rounded-lg border border-gray-200 py-4 transition hover:border-brand-gold hover:shadow"
          >
            <span className="text-3xl">{icons[i]}</span>
            <span className="mt-2 text-center text-xs md:text-sm">{name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
