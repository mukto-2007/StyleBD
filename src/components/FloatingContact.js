"use client";
import { usePathname } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { messengerLink, whatsappLink } from "@/lib/contact";

// নিচের কোণায় ভেসে থাকা WhatsApp ও Messenger বাটন (অ্যাডমিন পেজে দেখায় না)
export default function FloatingContact() {
  const { lang } = useLang();
  const path = usePathname();
  const wa = whatsappLink(lang);
  const ms = messengerLink();
  if ((!wa && !ms) || path.startsWith("/admin")) return null;

  const base =
    "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-lg";

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={base + " bg-green-600"}>
          💬 WhatsApp
        </a>
      )}
      {ms && (
        <a href={ms} target="_blank" rel="noopener noreferrer" className={base + " bg-blue-600"}>
          💬 Messenger
        </a>
      )}
    </div>
  );
}
