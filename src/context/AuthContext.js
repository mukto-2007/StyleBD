"use client";
// লগইন করা ব্যবহারকারীর তথ্য সব পেজে শেয়ার করা
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

async function post(url, body) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok, ...d };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // পেজ খোলার সময় দেখা, কেউ লগইন করা আছে কিনা
  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const d = await post("/api/auth/login", { email, password });
    if (d.ok) setUser(d.user);
    return d;
  }

  async function register(form) {
    const d = await post("/api/auth/register", form);
    if (d.ok) setUser(d.user);
    return d;
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
