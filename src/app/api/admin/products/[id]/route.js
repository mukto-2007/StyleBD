import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";
import { parseProduct } from "@/lib/productInput";

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

// পণ্য এডিট, শুধু স্টক বদল, বা লুকানো/দেখানো
export async function PATCH(request, { params }) {
  if (!(await requireAdmin())) return fail("forbidden", 403);
  const { id } = await params;
  const pid = Number(id);
  if (!Number.isInteger(pid)) return fail("id");

  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }

  try {
    let result;
    if (b.nameBn !== undefined) {
      const { rows: cats } = await pool.query("SELECT key FROM categories");
      const res = parseProduct(b, cats.map((c) => c.key));
      if (res.error) return fail(res.error);
      const d = res.data;
      result = await pool.query(
        `UPDATE products SET emoji = $2, images = $3, category = $4, name = $5, description = $6,
           price = $7, old_price = $8, sizes = $9, colors = $10, stock = $11, tags = $12
         WHERE id = $1`,
        [
          pid, d.emoji, JSON.stringify(d.images), d.category,
          JSON.stringify({ bn: d.nameBn, en: d.nameEn }),
          JSON.stringify({ bn: d.descBn, en: d.descEn }),
          d.price, d.oldPrice, JSON.stringify(d.sizes), JSON.stringify(d.colors),
          d.stock, JSON.stringify(d.tags),
        ]
      );
    } else if (b.stock !== undefined) {
      const stock = Number(b.stock);
      if (!Number.isInteger(stock) || stock < 0 || stock > 100000) return fail("stock");
      result = await pool.query("UPDATE products SET stock = $2 WHERE id = $1", [pid, stock]);
    } else if (b.active !== undefined) {
      result = await pool.query("UPDATE products SET active = $2 WHERE id = $1", [pid, b.active === true]);
    } else {
      return fail("empty");
    }
    if (result.rowCount === 0) return fail("notfound", 404);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("server", 500);
  }
}

// পণ্য মুছে ফেলা (পুরনো অর্ডারের তথ্য ঠিক থাকে)
export async function DELETE(request, { params }) {
  if (!(await requireAdmin())) return fail("forbidden", 403);
  const { id } = await params;
  const pid = Number(id);
  if (!Number.isInteger(pid)) return fail("id");
  try {
    const r = await pool.query("DELETE FROM products WHERE id = $1", [pid]);
    if (r.rowCount === 0) return fail("notfound", 404);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("server", 500);
  }
}
