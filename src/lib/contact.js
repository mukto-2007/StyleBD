// যোগাযোগের তথ্য আসে .env.local থেকে (ফাঁকা থাকলে ওই অংশ দেখানো হয় না)
export const contact = {
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  messenger: process.env.NEXT_PUBLIC_MESSENGER || "",
};

export function whatsappLink(lang) {
  if (!contact.whatsapp) return null;
  const text =
    lang === "bn"
      ? "আসসালামু আলাইকুম, StyleBD সম্পর্কে জানতে চাই।"
      : "Hello, I would like to know about StyleBD.";
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function messengerLink() {
  return contact.messenger ? `https://m.me/${contact.messenger}` : null;
}
