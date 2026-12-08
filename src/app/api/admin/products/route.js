import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";
import { mapProduct } from "@/lib/catalog";
import { parseProduct } from "@/lib/productInput";

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

// সব পণ্য (লুকানোগুলোসহ) ও ক্যাটাগরি
export async function GET() {
  if (!(await requireAdmin())) return fail("forbidden", 403);
  const [p, c] = await Promise.all([
    pool.query("SELECT * FROM products ORDER BY id DESC"),
    pool.query("SELECT key, icon, bn, en FROM categories ORDER BY sort, key"),
  ]);
  return NextResponse.json({
    products: p.rows.map((r) => ({ ...mapProduct(r), active: r.active })),
    categories: c.rows,
  });
}

// নতুন পণ্য যোগ
export async function POST(request) {
  if (!(await requireAdmin())) return fail("forbidden", 403);

  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }

  const { rows: cats } = await pool.query("SELECT key FROM categories");
  const res = parseProduct(b, cats.map((c) => c.key));
  if (res.error) return fail(res.error);
  const d = res.data;

  try {
    const { rows } = await pool.query(
      `INSERT INTO products (emoji, images, category, name, description, price, old_price, sizes, colors, stock, sold, added, tags, active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 0, (SELECT COALESCE(MAX(added), 0) + 1 FROM products), $11, true)
       RETURNING id`,
      [
        d.emoji, JSON.stringify(d.images), d.category,
        JSON.stringify({ bn: d.nameBn, en: d.nameEn }),
        JSON.stringify({ bn: d.descBn, en: d.descEn }),
        d.price, d.oldPrice, JSON.stringify(d.sizes), JSON.stringify(d.colors),
        d.stock, JSON.stringify(d.tags),
      ]
    );
    return NextResponse.json({ id: rows[0].id });
  } catch (e) {
    console.error(e);
    return fail("server", 500);
  }
}
