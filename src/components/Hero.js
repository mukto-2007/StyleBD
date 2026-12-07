"use client";
import { useLang } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="bg-brand-black text-brand-white">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24">
        <h1 className="text-3xl font-bold leading-tight md:text-5xl">
          {t.hero.title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-300">{t.hero.subtitle}</p>
        <a
          href="/shop"
          className="mt-8 inline-block rounded bg-brand-gold px-8 py-3 font-semibold text-brand-black transition hover:scale-105"
        >
          {t.hero.cta}
        </a>
      </div>
    </section>
  );
}
