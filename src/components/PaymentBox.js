"use client";
import { useLang } from "@/context/LanguageContext";
import { payText } from "@/lib/payText";

export default function PaymentBox({ method, setMethod, trx, setTrx, sender, setSender, total, numbers, errors }) {
  const { lang } = useLang();
  const p = payText[lang];
  const number = numbers[method];
  const inp = (bad) =>
    "mt-1 w-full rounded border px-3 py-2 " + (bad ? "border-red-500" : "border-gray-300");

  return (
    <div>
      <h2 className="text-lg font-bold">{p.title}</h2>

      <div className="mt-2 grid gap-2">
        {["cod", "bkash", "nagad"].map((m) => (
          <button
            type="button"
            key={m}
            onClick={() => setMethod(m)}
            className={
              "rounded border px-3 py-3 text-left text-sm " +
              (method === m ? "border-brand-gold bg-yellow-50 ring-2 ring-brand-gold" : "border-gray-300")
            }
          >
            {p.methods[m]}
          </button>
        ))}
      </div>

      {method === "cod" && <p className="mt-2 text-sm text-gray-600">{p.codNote}</p>}

      {method !== "cod" && (
        <div className="mt-3 rounded-lg bg-gray-50 p-3 text-sm">
          {number ? (
            <>
              <p>{p.sendTo}:</p>
              <p className="my-1 text-xl font-bold tracking-wide">{number}</p>
              <p>
                {p.amount}: <b>৳{total}</b>
              </p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-gray-600">
                {p.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>

              <label className="mt-3 block">
                {p.trx}
                <input
                  value={trx}
                  onChange={(e) => setTrx(e.target.value)}
                  autoCapitalize="characters"
                  className={inp(errors.trx)}
                />
                {errors.trx && <span className="text-xs text-red-600">{errors.trx}</span>}
              </label>

              <label className="mt-3 block">
                {p.sender}
                <input
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  inputMode="tel"
                  className={inp(errors.sender)}
                />
                {errors.sender && <span className="text-xs text-red-600">{errors.sender}</span>}
              </label>
            </>
          ) : (
            <p className="text-red-600">{p.errNumber}</p>
          )}
        </div>
      )}
    </div>
  );
}
