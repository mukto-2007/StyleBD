import { NextResponse } from "next/server";
import { limitRequest } from "@/lib/rateLimit";
import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";
import { createSession } from "@/lib/auth";

// ইমেইল না মিললেও একই সময় লাগানোর জন্য একটা নকল হ্যাশ
const DUMMY = bcrypt.hashSync("not-a-real-password", 10);

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

export async function POST(request) {
  const limited = await limitRequest(request, "login", 10, 900);
  if (limited) return limited;

  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }

  const email = String(b.email || "").trim().toLowerCase();
  const password = String(b.password || "");
  if (!email || !password || password.length > 72) return fail("invalid", 401);

  try {
    const { rows } = await pool.query(
      "SELECT id, name, email, phone, role, password_hash FROM users WHERE email = $1",
      [email]
    );
    const u = rows[0];
    const ok = await bcrypt.compare(password, u ? u.password_hash : DUMMY);
    // ইমেইল ভুল না পাসওয়ার্ড ভুল, তা বলা হয় না
    if (!u || !ok) return fail("invalid", 401);

    const user = { id: u.id, name: u.name, email: u.email, phone: u.phone, role: u.role };
    await createSession(user);
    return NextResponse.json({ user });
  } catch (e) {
    console.error(e);
    return fail("server", 500);
  }
}
