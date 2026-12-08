"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Pic from "@/components/Pic";
import { useAuth } from "@/context/AuthContext";

const ERR = {
  name: "নাম লিখুন (বাংলা ও ইংরেজি দুটোই, কমপক্ষে ২ অক্ষর)।",
  price: "সঠিক দাম দিন (সংখ্যায়)।",
  oldPrice: "ছাড়ের আগের দাম বর্তমান দামের চেয়ে বেশি হতে হবে।",
  category: "ক্যাটাগরি বাছুন।",
  sizes: "সাইজ দিন (কমা দিয়ে আলাদা, যেমন S, M, L)।",
  colors: "রং এই ধরনে দিন, প্রতি লাইনে একটা: কালো | Black | #111111",
  stock: "সঠিক স্টক দিন (সংখ্যায়)।",
  images: "ছবির লিংক https:// দিয়ে শুরু হতে হবে, আর প্রতি লাইনে একটা।",
};

function emptyForm(categories) {
  return {
    id: null,
    nameBn: "", nameEn: "", descBn: "", descEn: "",
    price: "", oldPrice: "",
    category: categories[0] ? categories[0].key : "",
    sizes: "S, M, L, XL",
    colors: "কালো | Black | #111111",
    stock: "", emoji: "🛍️", images: "",
    tags: { featured: false, new: true, best: false },
  };
}

function fromProduct(p) {
  return {
    id: p.id,
    nameBn: p.name.bn, nameEn: p.name.en,
    descBn: p.desc.bn, descEn: p.desc.en,
    price: String(p.price), oldPrice: p.oldPrice ? String(p.oldPrice) : "",
    category: p.category,
    sizes: p.sizes.join(", "),
    colors: p.colors.map((c) => `${c.bn} | ${c.en} | ${c.hex}`).join("\n"),
    stock: String(p.stock),
    emoji: p.emoji,
    images: p.images.join("\n"),
    tags: {
      featured: p.tags.includes("featured"),
      new: p.tags.includes("new"),
      best: p.tags.includes("best"),
    },
  };
}

async function call(url, method, body) {
  const r = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok, ...d };
}

// স্টক দ্রুত বদলানোর ঘর
function StockEditor({ p, busy, onSave }) {
  const [v, setV] = useState(String(p.stock));
  useEffect(() => {
    setV(String(p.stock));
  }, [p.stock]);
  return (
    <div className="flex items-center gap-2">
      <input
        value={v}
        onChange={(e) => setV(e.target.value)}
        inputMode="numeric"
        className="w-20 rounded border border-gray-300 px-2 py-1"
      />
      <button
        disabled={busy || v === String(p.stock)}
        onClick={() => onSave(p, v)}
        className="rounded bg-brand-black px-3 py-1 text-white disabled:opacity-40"
      >
        সেভ
      </button>
    </div>
  );
}

export default function AdminProducts() {
  const { user, loading } = useAuth();
  const [products, setProducts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/admin/products");
      const d = await r.json();
      if (!r.ok) throw new Error("x");
      setProducts(d.products);
      setCategories(d.categories);
      setError("");
    } catch {
      setError("তালিকা আনা যায়নি।");
      setProducts([]);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === "admin") load();
  }, [user, load]);

  const catName = (key) => {
    const c = categories.find((x) => x.key === key);
    return c ? c.bn : key;
  };

  async function saveStock(p, v) {
    setBusyId(p.id);
    const res = await call(`/api/admin/products/${p.id}`, "PATCH", { stock: v });
    setBusyId(null);
    if (!res.ok) window.alert(ERR.stock);
    load();
  }

  async function toggleActive(p) {
    setBusyId(p.id);
    await call(`/api/admin/products/${p.id}`, "PATCH", { active: !p.active });
    setBusyId(null);
    load();
  }

  async function remove(p) {
    if (!window.confirm(`"${p.name.bn}" মুছে ফেলবেন? এটা ফেরানো যাবে না। পুরনো অর্ডারের তথ্য ঠিক থাকবে। শুধু সাইট থেকে সরাতে চাইলে "লুকান" ব্যবহার করুন।`)) return;
    setBusyId(p.id);
    const res = await call(`/api/admin/products/${p.id}`, "DELETE");
    setBusyId(null);
    if (!res.ok) window.alert("মুছা যায়নি।");
    load();
  }

  async function submit(e) {
    e.preventDefault();
    setFormError("");
    setSaving(true);
    const payload = { ...form };
    delete payload.id;
    const res = form.id
      ? await call(`/api/admin/products/${form.id}`, "PATCH", payload)
      : await call("/api/admin/products", "POST", payload);
    setSaving(false);
    if (!res.ok) {
      setFormError(ERR[res.error] || "সেভ করা যায়নি।");
      return;
    }
    setForm(null);
    load();
  }

  if (loading) return <p className="px-4 py-16 text-center text-gray-500">লোড হচ্ছে...</p>;
  if (!user) {
    return (
      <section className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-gray-600">আগে লগইন করুন।</p>
        <Link href="/login" className="mt-5 inline-block rounded bg-brand-black px-6 py-3 text-brand-white">
          লগইন
        </Link>
      </section>
    );
  }
  if (user.role !== "admin") {
    return <p className="px-4 py-16 text-center text-gray-600">এই পেজ শুধু অ্যাডমিনের জন্য।</p>;
  }

  const inp = "mt-1 w-full rounded border border-gray-300 px-3 py-2";
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const tag = (k) => (e) => setForm({ ...form, tags: { ...form.tags, [k]: e.target.checked } });

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">
          পণ্য
          <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
        </h1>
        {!form && (
          <button
            onClick={() => {
              setFormError("");
              setForm(emptyForm(categories));
            }}
            className="rounded bg-brand-gold px-4 py-2 font-semibold text-brand-black"
          >
            + নতুন পণ্য
          </button>
        )}
      </div>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

      {form && (
        <form onSubmit={submit} className="mb-6 space-y-3 rounded-lg border border-gray-300 p-4 text-sm">
          <h2 className="text-lg font-bold">{form.id ? "পণ্য এডিট" : "নতুন পণ্য"}</h2>

          <label className="block">
            নাম (বাংলা)
            <input value={form.nameBn} onChange={set("nameBn")} className={inp} />
          </label>
          <label className="block">
            নাম (ইংরেজি)
            <input value={form.nameEn} onChange={set("nameEn")} className={inp} />
          </label>
          <label className="block">
            বিবরণ (বাংলা)
            <textarea value={form.descBn} onChange={set("descBn")} rows={2} className={inp} />
          </label>
          <label className="block">
            বিবরণ (ইংরেজি)
            <textarea value={form.descEn} onChange={set("descEn")} rows={2} className={inp} />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              দাম (৳)
              <input value={form.price} onChange={set("price")} inputMode="numeric" className={inp} />
            </label>
            <label className="block">
              ছাড়ের আগের দাম (ঐচ্ছিক)
              <input value={form.oldPrice} onChange={set("oldPrice")} inputMode="numeric" className={inp} />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              ক্যাটাগরি
              <select value={form.category} onChange={set("category")} className={inp}>
                {categories.map((c) => (
                  <option key={c.key} value={c.key}>{c.bn}</option>
                ))}
              </select>
            </label>
            <label className="block">
              স্টক
              <input value={form.stock} onChange={set("stock")} inputMode="numeric" className={inp} />
            </label>
          </div>

          <label className="block">
            সাইজ (কমা দিয়ে আলাদা)
            <input value={form.sizes} onChange={set("sizes")} className={inp} />
          </label>
          <label className="block">
            রং (প্রতি লাইনে একটা: বাংলা নাম | ইংরেজি নাম | #কোড)
            <textarea value={form.colors} onChange={set("colors")} rows={3} className={inp} />
          </label>
          <label className="block">
            ইমোজি (ছবি না থাকলে যেটা দেখাবে)
            <input value={form.emoji} onChange={set("emoji")} className={inp} />
          </label>
          <label className="block">
            ছবির লিংক (প্রতি লাইনে একটা, https:// দিয়ে শুরু; প্রথমটা মূল ছবি; না থাকলে ফাঁকা রাখুন)
            <textarea value={form.images} onChange={set("images")} rows={3} className={inp} />
          </label>

          <div className="flex flex-wrap gap-4">
            <label><input type="checkbox" checked={form.tags.featured} onChange={tag("featured")} /> ফিচারড</label>
            <label><input type="checkbox" checked={form.tags.new} onChange={tag("new")} /> নতুন</label>
            <label><input type="checkbox" checked={form.tags.best} onChange={tag("best")} /> বেস্ট সেলিং</label>
          </div>

          {formError && <p className="text-red-600">{formError}</p>}

          <div className="flex gap-3">
            <button disabled={saving} className="flex-1 rounded bg-brand-gold py-2.5 font-semibold text-brand-black disabled:opacity-50">
              {saving ? "সেভ হচ্ছে..." : "সেভ করুন"}
            </button>
            <button type="button" onClick={() => setForm(null)} className="rounded border border-gray-400 px-5">
              বাদ দিন
            </button>
          </div>
        </form>
      )}

      {products === null ? (
        <p className="text-gray-500">লোড হচ্ছে...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500">কোনো পণ্য নেই।</p>
      ) : (
        <div className="space-y-3">
          {products.map((p) => (
            <div key={p.id} className={"flex gap-3 rounded-lg border p-3 text-sm " + (p.active ? "border-gray-200" : "border-dashed border-gray-400 bg-gray-50")}>
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded bg-gray-100 text-3xl">
                <Pic src={p.images[0] || p.emoji} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {p.name.bn}
                  {!p.active && <span className="ml-2 rounded bg-gray-300 px-2 py-0.5 text-xs">লুকানো</span>}
                </p>
                <p className="text-xs text-gray-500">
                  {catName(p.category)} · ৳{p.price}
                  {p.oldPrice ? ` (আগে ৳${p.oldPrice})` : ""} · বিক্রি {p.sold}
                </p>
                <p className="mt-1 text-xs">
                  {p.stock === 0 ? (
                    <span className="font-semibold text-red-600">স্টক শেষ</span>
                  ) : p.stock <= 5 ? (
                    <span className="font-semibold text-orange-600">স্টক কম</span>
                  ) : (
                    <span className="text-green-700">স্টকে আছে</span>
                  )}
                </p>
                <div className="mt-2">
                  <StockEditor p={p} busy={busyId === p.id} onSave={saveStock} />
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setFormError("");
                      setForm(fromProduct(p));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded border border-brand-black px-3 py-1"
                  >
                    সম্পাদনা
                  </button>
                  <button disabled={busyId === p.id} onClick={() => toggleActive(p)} className="rounded border border-gray-400 px-3 py-1 disabled:opacity-40">
                    {p.active ? "লুকান" : "দেখান"}
                  </button>
                  <button disabled={busyId === p.id} onClick={() => remove(p)} className="rounded border border-red-600 px-3 py-1 text-red-600 disabled:opacity-40">
                    মুছুন
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
