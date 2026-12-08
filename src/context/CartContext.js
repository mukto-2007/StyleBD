"use client";
// কার্টের সব কাজ এক জায়গায়। কার্ট ব্রাউজারের localStorage-এ সেভ থাকে।
import { createContext, useContext, useEffect, useState } from "react";
import { useProducts } from "@/context/ProductsContext";

const CartContext = createContext();
const STORAGE_KEY = "stylebd-cart";
const DIRECT_KEY = "stylebd-direct";

export function CartProvider({ children }) {
  const { products } = useProducts();
  const [items, setItems] = useState([]); // { key, id, size, colorIdx, qty }
  const [direct, setDirect] = useState(null); // "এখনই কিনুন": শুধু একটা পণ্য
  const [ready, setReady] = useState(false);

  // পেজ খোলার সময় সেভ করা কার্ট ফিরিয়ে আনা
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
      const d = sessionStorage.getItem(DIRECT_KEY);
      if (d) setDirect(JSON.parse(d));
    } catch {}
    setReady(true);
  }, []);

  // কার্ট বদলালেই সেভ করা
  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  // "এখনই কিনুন"-এর পণ্য রিফ্রেশেও থাকবে
  useEffect(() => {
    if (!ready) return;
    if (direct) sessionStorage.setItem(DIRECT_KEY, JSON.stringify(direct));
    else sessionStorage.removeItem(DIRECT_KEY);
  }, [direct, ready]);

  // পণ্য যোগ করা (স্টকের বেশি যোগ হবে না)
  function addItem({ id, size, colorIdx }) {
    const p = products.find((x) => x.id === id);
    if (!p || p.stock === 0) return;
    const key = `${id}-${size}-${colorIdx}`;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) {
        return prev.map((i) =>
          i.key === key ? { ...i, qty: Math.min(i.qty + 1, p.stock) } : i
        );
      }
      return [...prev, { key, id, size, colorIdx, qty: 1 }];
    });
  }

  // "এখনই কিনুন": কার্টে না রেখে শুধু এই একটা পণ্য কেনা
  function buyNow({ id, size, colorIdx }) {
    const p = products.find((x) => x.id === id);
    if (!p || p.stock === 0) return;
    setDirect({ key: `${id}-${size}-${colorIdx}`, id, size, colorIdx, qty: 1 });
  }

  function clearDirect() {
    setDirect(null);
  }

  function setQty(key, qty) {
    setItems((prev) =>
      prev.map((i) => {
        if (i.key !== key) return i;
        const p = products.find((x) => x.id === i.id);
        return { ...i, qty: Math.max(1, Math.min(qty, p ? p.stock : qty)) };
      })
    );
  }

  function removeItem(key) {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }

  function clear() {
    setItems([]);
  }

  // পণ্যের পূর্ণ তথ্যসহ লাইন
  const lines = items
    .map((i) => ({ ...i, product: products.find((x) => x.id === i.id) }))
    .filter((l) => l.product);

  const directProduct = direct ? products.find((x) => x.id === direct.id) : null;
  const directLine = directProduct ? { ...direct, product: directProduct } : null;

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);

  return (
    <CartContext.Provider
      value={{
        lines, count, subtotal, ready,
        addItem, setQty, removeItem, clear,
        directLine, buyNow, clearDirect,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
