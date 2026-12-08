import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

// সব অর্ডারের তালিকা (শুধু অ্যাডমিন)
export async function GET(request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const s = new URL(request.url).searchParams.get("status");
  const filter = STATUSES.includes(s) ? s : null;

  const { rows } = await pool.query(
    `SELECT o.id, o.order_no, o.status, o.customer_name, o.phone, o.area, o.address, o.note,
       o.subtotal, o.delivery_fee, o.total, o.payment_method, o.payment_status,
       o.payment_trx_id, o.payment_sender, o.created_at,
       COALESCE(
         json_agg(json_build_object(
           'product_id', i.product_id, 'name', i.name, 'size', i.size,
           'color', i.color, 'qty', i.qty, 'unit_price', i.unit_price
         )) FILTER (WHERE i.id IS NOT NULL), '[]'
       ) AS items
     FROM orders o
     LEFT JOIN order_items i ON i.order_id = o.id
     WHERE ($1::text IS NULL OR o.status = $1)
     GROUP BY o.id
     ORDER BY o.created_at DESC
     LIMIT 100`,
    [filter]
  );
  return NextResponse.json({ orders: rows });
}
