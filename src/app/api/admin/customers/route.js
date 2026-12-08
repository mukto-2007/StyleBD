import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";

// কাস্টমারের তালিকা (শুধু অ্যাডমিন)। পাসওয়ার্ডের হ্যাশ কখনো পাঠানো হয় না।
export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.email, u.phone, u.role, u.created_at,
       COUNT(o.id) FILTER (WHERE o.status <> 'cancelled')::int AS orders,
       COALESCE(SUM(o.total) FILTER (WHERE o.status <> 'cancelled'), 0)::int AS spent
     FROM users u LEFT JOIN orders o ON o.user_id = u.id
     GROUP BY u.id
     ORDER BY u.created_at DESC
     LIMIT 200`
  );
  return NextResponse.json({ customers: rows });
}
