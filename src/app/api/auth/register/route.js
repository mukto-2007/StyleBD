import { NextResponse } from "next/server";
import { limitRequest } from "@/lib/rateLimit";
import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";
import { createSession } from "@/lib/auth";
import { cleanPhone, isEmail, isPhone } from "@/lib/validate";

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

export async function POST(request) {
  const limited = await limitRequest(request, "register", 5, 3600);
  if (limited) return limited;

  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }

  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim().toLowerCase();
  const phone = cleanPhone(String(b.phone || ""));
  const password = String(b.password || "");

  // সার্ভারে আবার যাচাই (ব্রাউজারের যাচাইয়ে ভরসা করা হয় না)
  if (name.length < 3 || name.length > 80) return fail("name");
  if (!isEmail(email)) return fail("email");
  if (!isPhone(phone)) return fail("phone");
  if (password.length < 8 || password.length > 72) return fail("password");

  // পাসওয়ার্ড কখনো সরাসরি রাখা হয় না, শুধু হ্যাশ
  const hash = await bcrypt.hash(password, 10);

  try {
    const { rows } = await pool.query(
      "INSERT INTO users (name, email, phone, password_hash) VALUES ($1, $2, $3, $4) RETURNING id, name, email, phone, role",
      [name, email, phone, hash]
    );
    await createSession(rows[0]);
    return NextResponse.json({ user: rows[0] });
  } catch (e) {
    if (e.code === "23505") return fail("exists", 409);
    console.error(e);
    return fail("server", 500);
  }
}
