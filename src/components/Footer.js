"use client";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { pagesText } from "@/lib/pagesText";
import { contact } from "@/lib/contact";
import FloatingContact from "@/components/FloatingContact";

export default function Footer() {
  const { lang, t } = useLang();
  const l = pagesText[lang].labels;
  const link = "hover:text-brand-gold";

  return (
    <footer className="mt-16 bg-brand-black text-brand-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-2xl font-bold">
            Style<span className="text-brand-gold">BD</span>
          </p>
          <p className="mt-2 text-sm text-gray-300">{t.footer.tagline}</p>
          {(contact.phone || contact.email) && (
            <div className="mt-3 space-y-1 text-sm text-gray-300">
              {contact.phone && <p>📞 {contact.phone}</p>}
              {contact.email && <p>✉️ {contact.email}</p>}
            </div>
          )}
        </div>
        <div>
          <p className="font-semibold text-brand-gold">{t.footer.links}</p>
          <div className="mt-2 flex flex-col gap-1 text-sm text-gray-300">
            <Link href="/shop" className={link}>{t.nav.shop}</Link>
            <Link href="/about" className={link}>{l.about}</Link>
            <Link href="/faq" className={link}>{l.faq}</Link>
            <Link href="/contact" className={link}>{l.contact}</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-brand-gold">{lang === "bn" ? "নীতিমালা" : "Policies"}</p>
          <div className="mt-2 flex flex-col gap-1 text-sm text-gray-300">
            <Link href="/privacy" className={link}>{l.privacy}</Link>
            <Link href="/terms" className={link}>{l.terms}</Link>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © 2026 StyleBD. {t.footer.rights}
      </p>
      <FloatingContact />
    </footer>
  );
}
