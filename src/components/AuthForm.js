"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { authText } from "@/lib/authText";

// mode: "login" বা "register"
export default function AuthForm({ mode }) {
  const { lang } = useLang();
  const a = authText[lang];
  const { login, register } = useAuth();
  const router = useRouter();
  const isReg = mode === "register";

  const [f, setF] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const ch = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const inp = "mt-1 w-full rounded border border-gray-300 px-3 py-2";

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const d = isReg ? await register(f) : await login(f.email, f.password);
    setBusy(false);
    if (d.ok) router.push("/account");
    else setError(a.errors[d.error] || a.errors.server);
  }

  return (
    <section className="mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">
        {isReg ? a.register : a.login}
        <span className="ml-2 inline-block h-1 w-10 bg-brand-gold align-middle" />
      </h1>

      <form onSubmit={submit} className="space-y-4">
        {isReg && (
          <label className="block text-sm">
            {a.name}
            <input value={f.name} onChange={ch("name")} required autoComplete="name" className={inp} />
          </label>
        )}
        <label className="block text-sm">
          {a.email}
          <input type="email" value={f.email} onChange={ch("email")} required autoComplete="email" className={inp} />
        </label>
        {isReg && (
          <label className="block text-sm">
            {a.phone}
            <input value={f.phone} onChange={ch("phone")} required inputMode="tel" autoComplete="tel" placeholder="01712345678" className={inp} />
          </label>
        )}
        <label className="block text-sm">
          {a.password}
          <input
            type="password"
            value={f.password}
            onChange={ch("password")}
            required
            minLength={isReg ? 8 : 1}
            autoComplete={isReg ? "new-password" : "current-password"}
            placeholder={isReg ? a.passwordHint : ""}
            className={inp}
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button disabled={busy} className="w-full rounded bg-brand-gold py-3 font-semibold text-brand-black hover:opacity-90 disabled:opacity-50">
          {busy ? a.wait : isReg ? a.registerBtn : a.loginBtn}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-gray-600">
        {isReg ? a.haveAccount : a.noAccount}{" "}
        <Link href={isReg ? "/login" : "/register"} className="font-semibold underline">
          {isReg ? a.login : a.register}
        </Link>
      </p>
    </section>
  );
}
