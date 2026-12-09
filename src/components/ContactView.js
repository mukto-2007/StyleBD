"use client";
import { useLang } from "@/context/LanguageContext";
import { contact, messengerLink, whatsappLink } from "@/lib/contact";

const T = {
  bn: {
    title: "যোগাযোগ",
    intro: "অর্ডার, ডেলিভারি বা পণ্য নিয়ে কিছু জানতে চাইলে আমাদের সাথে যোগাযোগ করুন। অর্ডার নিয়ে লিখলে অর্ডার নম্বর (SBD-...) জানাবেন।",
    phone: "ফোন",
    email: "ইমেইল",
    address: "ঠিকানা",
    wa: "WhatsApp-এ মেসেজ করুন",
    ms: "Messenger-এ মেসেজ করুন",
    none: "যোগাযোগের তথ্য শীঘ্রই যোগ করা হবে।",
  },
  en: {
    title: "Contact Us",
    intro: "Contact us for anything about orders, delivery or products. If it is about an order, please mention the order number (SBD-...).",
    phone: "Phone",
    email: "Email",
    address: "Address",
    wa: "Message on WhatsApp",
    ms: "Message on Messenger",
    none: "Contact details will be added soon.",
  },
};

export default function ContactView() {
  const { lang } = useLang();
  const t = T[lang];
  const wa = whatsappLink(lang);
  const ms = messengerLink();
  const any = contact.phone || contact.email || contact.address || wa || ms;

  const row = "rounded-lg border border-gray-200 p-4 text-sm";

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">
        {t.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>
      <p className="mt-3 text-gray-600">{t.intro}</p>

      {!any && <p className="mt-6 text-gray-500">{t.none}</p>}

      <div className="mt-6 space-y-3">
        {contact.phone && (
          <div className={row}>
            <p className="text-xs text-gray-500">{t.phone}</p>
            <a href={`tel:${contact.phone}`} className="text-lg font-semibold underline">
              {contact.phone}
            </a>
          </div>
        )}
        {contact.email && (
          <div className={row}>
            <p className="text-xs text-gray-500">{t.email}</p>
            <a href={`mailto:${contact.email}`} className="text-lg font-semibold underline">
              {contact.email}
            </a>
          </div>
        )}
        {contact.address && (
          <div className={row}>
            <p className="text-xs text-gray-500">{t.address}</p>
            <p className="text-base">{contact.address}</p>
          </div>
        )}
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-green-600 py-3 text-center font-semibold text-white">
            💬 {t.wa}
          </a>
        )}
        {ms && (
          <a href={ms} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-blue-600 py-3 text-center font-semibold text-white">
            💬 {t.ms}
          </a>
        )}
      </div>
    </section>
  );
}
