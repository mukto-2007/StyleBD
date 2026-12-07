"use client";
import { useLang } from "@/context/LanguageContext";

// নমুনা রিভিউ। আসল কাস্টমারের রিভিউ পেলে এগুলো বদলে দিন।
const reviews = [
  { name: "Rahim", bn: "কাপড়ের মান খুব ভালো, সাইজও ঠিক ছিল।", en: "Great fabric quality and the size was right." },
  { name: "Nusrat", bn: "দ্রুত ডেলিভারি পেয়েছি, প্যাকেজিং সুন্দর।", en: "Fast delivery and nice packaging." },
  { name: "Tanvir", bn: "দামের তুলনায় পাঞ্জাবিটা দারুণ।", en: "The panjabi is great for the price." },
];

export default function Reviews() {
  const { lang, t } = useLang();
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-6 text-center text-2xl font-bold">{t.reviews.title}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((r) => (
          <div key={r.name} className="rounded-lg border border-gray-200 p-4">
            <p className="text-brand-gold">★★★★★</p>
            <p className="mt-2 text-sm">{r[lang]}</p>
            <p className="mt-3 text-sm font-semibold">{r.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
