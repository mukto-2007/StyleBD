"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const ERR = {
  key: "কী (key) শুধু ছোট ইংরেজি অক্ষর, সংখ্যা ও হাইফেন, ২–৩০ অক্ষর।",
  name: "বাংলা ও ইংরেজি নাম দুটোই দিন।",
  exists: "এই কী দিয়ে আগেই ক্যাটাগরি আছে।",
  inUse: "এই ক্যাটাগরিতে পণ্য আছে। আগে পণ্যগুলো অন্য ক্যাটাগরিতে নিন।",
};

async function call(url, method, body) {
  const r = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok, ...d };
}

export default function AdminCategories() {
  const { user, loading } = useAuth();
  const [cats, setCats] = useState(null);
  const [error, setError] = useState("");
  const [add, setAdd] = useState({ key: "", icon: "", bn: "", en: "" });
  const [edit, setEdit] = useState(null); // { key, icon, bn, en }

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/admin/categories");
      const d = await r.json();
      if (!r.ok) throw new Error("x");
      setCats(d.categories);
    } catch {
      setError("তালিকা আনা যায়নি।");
      setCats([]);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === "admin") load();
  }, [user, load]);

  async function create(e) {
    e.preventDefault();
    setError("");
    const res = await call("/api/admin/categories", "POST", add);
    if (!res.ok) {
      setError(ERR[res.error] || "যোগ করা যায়নি।");
      return;
    }
    setAdd({ key: "", icon: "", bn: "", en: "" });
    load();
  }

  async function saveEdit() {
    setError("");
    const res = await call(`/api/admin/categories/${edit.key}`, "PATCH", edit);
    if (!res.ok) {
      setError(ERR[res.error] || "সেভ করা যায়নি।");
      return;
    }
    setEdit(null);
    load();
  }

  async function remove(c) {
    if (!window.confirm(`"${c.bn}" ক্যাটাগরি মুছবেন?`)) return;
    setError("");
    const res = await call(`/api/admin/categories/${c.key}`, "DELETE");
    if (!res.ok) setError(ERR[res.error] || "মুছা যায়নি।");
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

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold">
        ক্যাটাগরি
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

      <form onSubmit={create} className="mb-6 grid grid-cols-2 gap-3 rounded-lg border border-gray-300 p-4 text-sm">
        <h2 className="col-span-2 text-lg font-bold">নতুন ক্যাটাগরি</h2>
        <label className="block">
          কী (ছোট ইংরেজি, যেমন shoes)
          <input value={add.key} onChange={(e) => setAdd({ ...add, key: e.target.value })} className={inp} />
        </label>
        <label className="block">
          আইকন (ইমোজি)
          <input value={add.icon} onChange={(e) => setAdd({ ...add, icon: e.target.value })} className={inp} />
        </label>
        <label className="block">
          নাম (বাংলা)
          <input value={add.bn} onChange={(e) => setAdd({ ...add, bn: e.target.value })} className={inp} />
        </label>
        <label className="block">
          নাম (ইংরেজি)
          <input value={add.en} onChange={(e) => setAdd({ ...add, en: e.target.value })} className={inp} />
        </label>
        <button className="col-span-2 rounded bg-brand-gold py-2.5 font-semibold text-brand-black">যোগ করুন</button>
      </form>

      {cats === null ? (
        <p className="text-gray-500">লোড হচ্ছে...</p>
      ) : (
        <div className="space-y-3">
          {cats.map((c) => (
            <div key={c.key} className="rounded-lg border border-gray-200 p-3 text-sm">
              {edit && edit.key === c.key ? (
                <div className="grid grid-cols-3 gap-2">
                  <input value={edit.icon} onChange={(e) => setEdit({ ...edit, icon: e.target.value })} className={inp} />
                  <input value={edit.bn} onChange={(e) => setEdit({ ...edit, bn: e.target.value })} className={inp} />
                  <input value={edit.en} onChange={(e) => setEdit({ ...edit, en: e.target.value })} className={inp} />
                  <button onClick={saveEdit} className="col-span-2 rounded bg-brand-black py-2 text-white">সেভ</button>
                  <button onClick={() => setEdit(null)} className="rounded border border-gray-400 py-2">বাদ</button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">
                      {c.icon} {c.bn} / {c.en}
                    </p>
                    <p className="text-xs text-gray-500">কী: {c.key} · পণ্য: {c.count}টি</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEdit({ key: c.key, icon: c.icon, bn: c.bn, en: c.en })} className="rounded border border-brand-black px-3 py-1">
                      সম্পাদনা
                    </button>
                    <button onClick={() => remove(c)} className="rounded border border-red-600 px-3 py-1 text-red-600">
                      মুছুন
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
