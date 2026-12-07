"use client";
import { useLang } from "@/context/LanguageContext";

const icons = ["🚚", "💵", "🔄", "✅"];

export default function WhyUs() {
  const { t } = useLang();
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-center text-2xl font-bold">{t.whyUs.title}</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.whyUs.items.map((it, i) => (
            <div key={it.t} className="rounded-lg bg-white p-4 text-center shadow-sm">
              <div className="text-3xl">{icons[i]}</div>
              <p className="mt-2 font-semibold">{it.t}</p>
              <p className="mt-1 text-sm text-gray-500">{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
