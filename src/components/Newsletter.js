"use client";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";

export default function Newsletter() {
  const { lang, t } = useLang();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  // ইমেইল যাচাই। ডাটাবেসে সংরক্ষণ Phase 4-এ যুক্ত হবে।
  function submit(e) {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      setMsg(lang === "bn" ? "সঠিক ইমেইল দিন।" : "Please enter a valid email.");
      return;
    }
    setMsg(lang === "bn" ? "ধন্যবাদ!" : "Thank you!");
    setEmail("");
  }

  return (
    <section className="bg-brand-black py-12 text-brand-white">
      <div className="mx-auto max-w-xl px-4 text-center">
        <h2 className="text-2xl font-bold">{t.newsletter.title}</h2>
        <p className="mt-2 text-sm text-gray-300">{t.newsletter.desc}</p>
        <form onSubmit={submit} className="mt-5 flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.newsletter.placeholder}
            className="min-w-0 flex-1 rounded px-3 py-2 text-brand-black"
          />
          <button className="rounded bg-brand-gold px-4 py-2 font-semibold text-brand-black">
            {t.newsletter.button}
          </button>
        </form>
        {msg && <p className="mt-3 text-sm text-brand-gold">{msg}</p>}
      </div>
    </section>
  );
}
