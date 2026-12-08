import fs from "fs";

const file = "src/components/CheckoutView.js";
let s = fs.readFileSync(file, "utf8");

if (s.includes("directLine")) {
  console.log("আগেই হয়েছে:", file);
  process.exit(0);
}

const pairs = [
  [
    'import { useEffect, useState } from "react";',
    'import { useEffect, useState } from "react";\nimport { useSearchParams } from "next/navigation";',
  ],
  [
    "const { lines, subtotal, ready, clear } = useCart();",
    `const { lines: cartLines, ready, clear, directLine, clearDirect } = useCart();
  const params = useSearchParams();
  const buyMode = params.get("buy") === "now" && !!directLine; // এখনই কিনুন: শুধু একটা পণ্য
  const lines = buyMode ? [directLine] : cartLines;
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0);`,
  ],
  [
    "clear(); // কার্ট খালি করা",
    "if (buyMode) clearDirect(); else clear(); // যা কেনা হলো শুধু সেটাই সরানো",
  ],
];

for (const [from] of pairs) {
  if (!s.includes(from)) {
    console.log("পাওয়া যায়নি:", from.slice(0, 50));
    process.exit(1);
  }
}
for (const [from, to] of pairs) s = s.replace(from, () => to);
fs.writeFileSync(file, s);
console.log("ঠিক:", file);
