import fs from "fs";

const jobs = [
  { f: "src/components/ProductCard.js", pairs: [["{p.emoji}", "<Pic src={p.images?.[0] || p.emoji} />"]] },
  { f: "src/components/ProductView.js", pairs: [["{p.images[img]}", "<Pic src={p.images[img]} />"], ["{im}", "<Pic src={im} />"]] },
  { f: "src/components/CartView.js", pairs: [["{l.product.emoji}", "<Pic src={l.product.images?.[0] || l.product.emoji} />"]] },
];

for (const j of jobs) {
  let s = fs.readFileSync(j.f, "utf8");
  if (s.includes("components/Pic")) { console.log("আগেই হয়েছে:", j.f); continue; }
  if (!s.includes('"use client";') || j.pairs.some(([from]) => !s.includes(from))) {
    console.log("পাওয়া যায়নি:", j.f);
    continue;
  }
  for (const [from, to] of j.pairs) s = s.replace(from, () => to);
  s = s.replace('"use client";', () => '"use client";\nimport Pic from "@/components/Pic";');
  fs.writeFileSync(j.f, s);
  console.log("ঠিক:", j.f);
}
