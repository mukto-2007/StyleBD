// অ্যাডমিনের পাঠানো পণ্যের তথ্য যাচাই। ভুল থাকলে { error } ফেরত দেয়।
const HEX = /^#[0-9a-fA-F]{6}$/;

export function parseProduct(b, categoryKeys) {
  const str = (v, max) => String(v ?? "").trim().slice(0, max);

  const nameBn = str(b.nameBn, 120);
  const nameEn = str(b.nameEn, 120);
  if (nameBn.length < 2 || nameEn.length < 2) return { error: "name" };
  const descBn = str(b.descBn, 1000);
  const descEn = str(b.descEn, 1000);

  const price = Number(b.price);
  if (!Number.isInteger(price) || price < 1 || price > 1000000) return { error: "price" };

  let oldPrice = null;
  if (String(b.oldPrice ?? "").trim() !== "") {
    oldPrice = Number(b.oldPrice);
    if (!Number.isInteger(oldPrice) || oldPrice <= price || oldPrice > 1000000) {
      return { error: "oldPrice" };
    }
  }

  const category = String(b.category || "");
  if (!categoryKeys.includes(category)) return { error: "category" };

  const sizes = String(b.sizes || "")
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sizes.length < 1 || sizes.length > 12 || sizes.some((s) => s.length > 12)) {
    return { error: "sizes" };
  }

  // প্রতি লাইনে একটা রং: বাংলা নাম | ইংরেজি নাম | #রঙের কোড
  const colors = [];
  for (const line of String(b.colors || "").split("\n")) {
    if (!line.trim()) continue;
    const [bn, en, hex] = line.split("|").map((x) => x.trim());
    if (!bn || !en || !HEX.test(hex || "")) return { error: "colors" };
    colors.push({ bn: bn.slice(0, 30), en: en.slice(0, 30), hex });
  }
  if (colors.length < 1 || colors.length > 10) return { error: "colors" };

  const stock = Number(b.stock);
  if (!Number.isInteger(stock) || stock < 0 || stock > 100000) return { error: "stock" };

  const emoji = str(b.emoji, 8) || "🛍️";

  // ছবি: https লিংক বা ছোট ইমোজি, প্রতি লাইনে একটা
  const images = [];
  for (const line of String(b.images || "").split("\n")) {
    const v = line.trim();
    if (!v) continue;
    if (/^https:\/\/\S+$/.test(v) && v.length <= 500) images.push(v);
    else if (v.length <= 8 && !/^https?:/i.test(v)) images.push(v);
    else return { error: "images" };
  }
  if (images.length > 8) return { error: "images" };
  if (images.length === 0) images.push(emoji);

  const t = b.tags || {};
  const tags = ["featured", "new", "best"].filter((k) => t[k] === true);

  return {
    data: { nameBn, nameEn, descBn, descEn, price, oldPrice, category, sizes, colors, stock, emoji, images, tags },
  };
}
