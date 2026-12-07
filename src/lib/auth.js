import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { pool } from "@/lib/db";

const COOKIE = "stylebd_session";

// গোপন চাবি না থাকলে বা ছোট হলে সরাসরি থেমে যাবে (নিরাপত্তার জন্য)
function key() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET সেট করা নেই");
  return new TextEncoder().encode(s);
}

// লগইন সেশন তৈরি: ৭ দিনের নিরাপদ কুকি
export async function createSession(user) {
  const token = await new SignJWT({ uid: user.id, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key());
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

// এখন যিনি লগইন করা আছেন তার তথ্য, না থাকলে null
export async function getUser() {
  try {
    const jar = await cookies();
    const token = jar.get(COOKIE)?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, key());
    const { rows } = await pool.query(
      "SELECT id, name, email, phone, role FROM users WHERE id = $1",
      [payload.uid]
    );
    return rows[0] || null;
  } catch {
    return null;
  }
}
