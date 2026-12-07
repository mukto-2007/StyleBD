"use client";
import { useLang } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-16 bg-brand-black text-brand-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-2">
        <div>
          <p className="text-2xl font-bold">
            Style<span className="text-brand-gold">BD</span>
          </p>
          <p className="mt-2 text-sm text-gray-300">{t.footer.tagline}</p>
        </div>
        <div>
          <p className="font-semibold text-brand-gold">{t.footer.links}</p>
          <div className="mt-2 flex flex-col gap-1 text-sm text-gray-300">
            <a href="/about">{t.nav.about}</a>
            <a href="/contact">{t.nav.contact}</a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © 2026 StyleBD. {t.footer.rights}
      </p>
    </footer>
  );
}
