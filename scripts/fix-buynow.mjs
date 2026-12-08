import fs from "fs";

const file = "src/components/ProductView.js";
let s = fs.readFileSync(file, "utf8");

// ১. useCart থেকে buyNow আনা
if (!s.includes("addItem, buyNow")) {
  s = s.replace("const { addItem } = useCart();", "const { addItem, buyNow } = useCart();");
}

// ২. কেনার বাটনের কাজ বদলানো
const re = /addItem\(\{ id: p\.id, size, colorIdx: color \}\);\s*if \(mode === "buy"\) \{\s*router\.push\("\/checkout"\);\s*\} else \{\s*setMsg\(\{ ok: true, text: c\.added \}\);\s*\}/;
const neu = `if (mode === "buy") {
      buyNow({ id: p.id, size, colorIdx: color });
      router.push("/checkout?buy=now");
    } else {
      addItem({ id: p.id, size, colorIdx: color });
      setMsg({ ok: true, text: c.added });
    }`;

if (re.test(s)) {
  s = s.replace(re, () => neu);
  console.log("বদল করা হয়েছে ✓");
} else if (s.includes("checkout?buy=now")) {
  console.log("আগেই ঠিক আছে ✓");
} else {
  console.log("কোড মেলেনি, নিচের লাইনগুলো আমাকে পাঠান");
}
fs.writeFileSync(file, s);
