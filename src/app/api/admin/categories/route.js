import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

// ক্যাটাগরির তালিকা, প্রতিটায় কতগুলো পণ্য আছে সহ
export async function GET() {
  if (!(await requireAdmin())) return fail("forbidden", 403);
  const { rows } = await pool.query(
    `SELECT c.key, c.icon, c.bn, c.en, COUNT(p.id)::int AS count
     FROM categories c LEFT JOIN products p ON p.category = c.key
     GROUP BY c.key ORDER BY c.sort, c.key`
  );
  return NextResponse.json({ categories: rows });
}

// নতুন ক্যাটাগরি
export async function POST(request) {
  if (!(await requireAdmin())) return fail("forbidden", 403);
  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }
  const key = String(b.key || "").trim().toLowerCase();
  const bn = String(b.bn || "").trim().slice(0, 40);
  const en = String(b.en || "").trim().slice(0, 40);
  const icon = String(b.icon || "").trim().slice(0, 8) || "🏷️";
  if (!/^[a-z0-9-]{2,30}$/.test(key)) return fail("key");
  if (!bn || !en) return fail("name");
  try {
    await pool.query(
      "INSERT INTO categories (key, icon, bn, en, sort) VALUES ($1, $2, $3, $4, (SELECT COALESCE(MAX(sort), 0) + 1 FROM categories))",
      [key, icon, bn, en]
    );
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e.code === "23505") return fail("exists", 409);
    console.error(e);
    return fail("server", 500);
  }
}
