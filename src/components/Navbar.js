"use client";
import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { authText } from "@/lib/authText";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const { count } = useCart();
  const { user } = useAuth();
  const a = authText[lang];
  const [open, setOpen] = useState(false); // মোবাইল মেনু

  const accountHref = user ? "/account" : "/login";
  const accountLabel = user ? a.account.title : a.login;

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/shop", label: t.nav.shop },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
    { href: accountHref, label: accountLabel },
    ...(user && user.role === "admin" ? [{ href: "/admin", label: lang === "bn" ? "অ্যাডমিন" : "Admin" }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 bg-brand-black text-brand-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Style<span className="text-brand-gold">BD</span>
        </Link>

        {/* ডেস্কটপ মেনু */}
        <nav className="hidden gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-brand-gold">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            className="rounded border border-brand-gold px-2 py-1 text-sm text-brand-gold"
          >
            {lang === "bn" ? "EN" : "বাং"}
          </button>
          <Link href={accountHref} aria-label={accountLabel} className="text-lg hover:text-brand-gold">
            👤
          </Link>
          <Link href="/cart" className="relative text-sm hover:text-brand-gold">
            🛒 {t.nav.cart}
            {count > 0 && (
              <span className="absolute -right-3 -top-2 rounded-full bg-brand-gold px-1.5 text-xs font-bold text-brand-black">
                {count}
              </span>
            )}
          </Link>
          <button onClick={() => setOpen(!open)} className="ml-2 text-2xl md:hidden" aria-label="menu">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* মোবাইল মেনু */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-4 pb-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 hover:text-brand-gold">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
