import fs from "fs";

const NEW = 'import { useProducts } from "@/context/ProductsContext";';
const jobs = [
  { f: "src/components/ProductSection.js", imp: 'import { products } from "@/lib/products";', anchor: "const { t } = useLang();", hook: "const { products } = useProducts();" },
  { f: "src/components/Categories.js", imp: 'import { categories } from "@/lib/products";', anchor: "const { lang, t } = useLang();", hook: "const { categories } = useProducts();" },
  { f: "src/components/ShopView.js", imp: 'import { products, categories } from "@/lib/products";', anchor: "const { lang } = useLang();", hook: "const { products, categories } = useProducts();" },
  { f: "src/components/ProductView.js", imp: 'import { products } from "@/lib/products";', anchor: "const { lang } = useLang();", hook: "const { products } = useProducts();" },
  { f: "src/context/CartContext.js", imp: 'import { products } from "@/lib/products";', anchor: "export function CartProvider({ children }) {", hook: "const { products } = useProducts();" },
  { f: "src/components/AccountView.js", imp: 'import { products } from "@/lib/products";', anchor: "const { lang } = useLang();", hook: "const { products } = useProducts();" },
];

for (const j of jobs) {
  let s = fs.readFileSync(j.f, "utf8");
  if (s.includes("useProducts")) { console.log("আগেই হয়েছে:", j.f); continue; }
  if (!s.includes(j.imp) || !s.includes(j.anchor)) { console.log("পাওয়া যায়নি:", j.f); continue; }
  s = s.replace(j.imp, NEW).replace(j.anchor, j.anchor + "\n  " + j.hook);
  fs.writeFileSync(j.f, s);
  console.log("ঠিক:", j.f);
}
