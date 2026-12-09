import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

function clientIp(request) {
  const nf = request.headers.get("x-nf-client-connection-ip");
  if (nf) return nf.trim();
  const xf = request.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

// একই আইপি নির্দিষ্ট সময়ে কতবার চেষ্টা করতে পারবে।
// সীমা পেরোলে 429 ফেরত দেয়, না হলে null। হিসাব ডাটাবেসে থাকে, তাই সার্ভার বদলালেও কাজ করে।
export async function limitRequest(request, name, max, windowSec) {
  const key = `${name}:${clientIp(request)}`;
  try {
    const { rows } = await pool.query(
      `INSERT INTO rate_limits (key, window_start, count) VALUES ($1, now(), 1)
       ON CONFLICT (key) DO UPDATE SET
         count = CASE WHEN rate_limits.window_start < now() - make_interval(secs => $2::double precision)
                      THEN 1 ELSE rate_limits.count + 1 END,
         window_start = CASE WHEN rate_limits.window_start < now() - make_interval(secs => $2::double precision)
                             THEN now() ELSE rate_limits.window_start END
       RETURNING count`,
      [key, windowSec]
    );
    // মাঝে মাঝে পুরনো হিসাব মুছে ফেলা
    if (Math.random() < 0.02) {
      pool
        .query("DELETE FROM rate_limits WHERE window_start < now() - interval '1 day'")
        .catch(() => {});
    }
    if (rows[0].count > max) {
      return NextResponse.json(
        { error: "tooMany" },
        { status: 429, headers: { "Retry-After": String(windowSec) } }
      );
    }
  } catch (e) {
    // হিসাব রাখতে ব্যর্থ হলে ক্রেতাকে আটকানো হয় না
    console.error("rate limit error", e);
  }
  return null;
}
