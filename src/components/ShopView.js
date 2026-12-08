"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { useProducts } from "@/context/ProductsContext";
import { shopText } from "@/lib/shopText";
import ProductCard from "@/components/ProductCard";

export default function ShopView() {
  const { lang } = useLang();
  const { products, categories } = useProducts();
  const s = shopText[lang];
  const params = useSearchParams();

  const [cat, setCat] = useState(params.get("cat") || "all");
  const [q, setQ] = useState("");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sort, setSort] = useState("newest");

  // ফিল্টার ও সর্টিং
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const r = products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        p.price <= maxPrice &&
        (!term ||
          p.name.bn.toLowerCase().includes(term) ||
          p.name.en.toLowerCase().includes(term))
    );
    const sorters = {
      newest: (a, b) => b.added - a.added,
      popular: (a, b) => b.sold - a.sold,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
    };
    return [...r].sort(sorters[sort]);
  }, [cat, q, maxPrice, sort]);

  function reset() {
    setCat("all");
    setQ("");
    setMaxPrice(3000);
    setSort("newest");
  }

  const chip = (active) =>
    "whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition " +
    (active ? "border-brand-black bg-brand-black text-brand-white" : "border-gray-300 hover:border-brand-gold");

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-5 text-3xl font-bold">
        {s.title}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={s.search}
        className="w-full rounded border border-gray-300 px-3 py-2"
      />

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        <button onClick={() => setCat("all")} className={chip(cat === "all")}>{s.all}</button>
        {categories.map((c) => (
          <button key={c.key} onClick={() => setCat(c.key)} className={chip(cat === c.key)}>
            {c[lang]}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="block text-sm">
          {s.maxPrice}: <b>৳{maxPrice}</b>
          <input
            type="range"
            min="300"
            max="3000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="mt-1 w-full accent-yellow-600"
          />
        </label>
        <label className="block text-sm">
          {s.sort}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
          >
            <option value="newest">{s.newest}</option>
            <option value="popular">{s.popular}</option>
            <option value="low">{s.low}</option>
            <option value="high">{s.high}</option>
          </select>
        </label>
      </div>

      <p className="mt-5 text-sm text-gray-500">{s.count(list.length)}</p>

      {list.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-gray-500">{s.none}</p>
          <button onClick={reset} className="mt-4 rounded bg-brand-black px-5 py-2 text-brand-white">
            {s.reset}
          </button>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}
