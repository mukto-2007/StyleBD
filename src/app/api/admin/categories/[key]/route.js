import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

// ক্যাটাগরির নাম/আইকন বদল
export async function PATCH(request, { params }) {
  if (!(await requireAdmin())) return fail("forbidden", 403);
  const { key } = await params;
  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }
  const bn = String(b.bn || "").trim().slice(0, 40);
  const en = String(b.en || "").trim().slice(0, 40);
  const icon = String(b.icon || "").trim().slice(0, 8) || "🏷️";
  if (!bn || !en) return fail("name");
  const r = await pool.query(
    "UPDATE categories SET icon = $2, bn = $3, en = $4 WHERE key = $1",
    [key, icon, bn, en]
  );
  if (r.rowCount === 0) return fail("notfound", 404);
  return NextResponse.json({ ok: true });
}

// ক্যাটাগরি মুছা (পণ্য থাকলে মুছবে না)
export async function DELETE(request, { params }) {
  if (!(await requireAdmin())) return fail("forbidden", 403);
  const { key } = await params;
  try {
    const r = await pool.query("DELETE FROM categories WHERE key = $1", [key]);
    if (r.rowCount === 0) return fail("notfound", 404);
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e.code === "23503") return fail("inUse", 409);
    console.error(e);
    return fail("server", 500);
  }
}
