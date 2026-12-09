"use client";
import { useLang } from "@/context/LanguageContext";
import { pagesText } from "@/lib/pagesText";
import { legalText } from "@/lib/legalText";

// আমাদের সম্পর্কে, প্রশ্নোত্তর, গোপনীয়তা নীতি ও শর্তাবলী: সব এই একটা অংশ দিয়ে দেখানো হয়
export default function InfoPage({ slug }) {
  const { lang } = useLang();
  const page = pagesText[lang][slug] || legalText[lang][slug];
  if (!page) return null;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">
        {page.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>
      {page.updated && <p className="mt-1 text-xs text-gray-500">{page.updated}</p>}
      {page.intro && <p className="mt-3 text-gray-600">{page.intro}</p>}

      {page.items && (
        <div className="mt-6 space-y-3">
          {page.items.map((it) => (
            <details key={it.q} className="rounded-lg border border-gray-200 p-4">
              <summary className="cursor-pointer font-semibold">{it.q}</summary>
              <p className="mt-2 text-sm text-gray-600">{it.a}</p>
            </details>
          ))}
        </div>
      )}

      {page.sections &&
        page.sections.map((s) => (
          <div key={s.h} className="mt-7">
            <h2 className="text-xl font-bold">{s.h}</h2>
            {s.list && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
                {s.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
            {s.body &&
              s.body.map((p) => (
                <p key={p} className="mt-2 text-gray-700">
                  {p}
                </p>
              ))}
          </div>
        ))}
    </section>
  );
}
