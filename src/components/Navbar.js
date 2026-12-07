"use client";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false); // মোবাইল মেনু

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/shop", label: t.nav.shop },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-brand-black text-brand-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="text-2xl font-bold tracking-wide">
          Style<span className="text-brand-gold">BD</span>
        </a>

        {/* ডেস্কটপ মেনু */}
        <nav className="hidden gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-brand-gold">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            className="rounded border border-brand-gold px-2 py-1 text-sm text-brand-gold"
          >
            {lang === "bn" ? "EN" : "বাং"}
          </button>
          <a href="/cart" className="text-sm hover:text-brand-gold">🛒 {t.nav.cart}</a>
          <button onClick={() => setOpen(!open)} className="text-2xl md:hidden" aria-label="menu">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* মোবাইল মেনু */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-4 pb-3 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-2 hover:text-brand-gold">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
