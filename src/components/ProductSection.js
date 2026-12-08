"use client";
import { useLang } from "@/context/LanguageContext";
import { useProducts } from "@/context/ProductsContext";
import ProductCard from "@/components/ProductCard";

// tag: "featured", "new" বা "best"
export default function ProductSection({ tag }) {
  const { t } = useLang();
  const { products } = useProducts();
  const titles = { featured: t.featured, new: t.newArrivals, best: t.bestSelling };
  const items = products.filter((p) => p.tags.includes(tag));

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="mb-5 text-2xl font-bold">
        {titles[tag]}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {items.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
