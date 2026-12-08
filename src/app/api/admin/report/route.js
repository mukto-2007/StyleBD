import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";

// বিক্রির রিপোর্ট (শুধু অ্যাডমিন)। বাতিল অর্ডার হিসাবে ধরা হয় না।
export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  try {
    const [sales, alerts, top, low] = await Promise.all([
      pool.query(
        `WITH b AS (
           SELECT (date_trunc('day', now() AT TIME ZONE 'Asia/Dhaka') AT TIME ZONE 'Asia/Dhaka') AS today
         )
         SELECT
           COUNT(*) FILTER (WHERE o.created_at >= b.today)::int AS today_orders,
           COALESCE(SUM(o.total) FILTER (WHERE o.created_at >= b.today), 0)::int AS today_sales,
           COUNT(*) FILTER (WHERE o.created_at >= now() - interval '7 days')::int AS d7_orders,
           COALESCE(SUM(o.total) FILTER (WHERE o.created_at >= now() - interval '7 days'), 0)::int AS d7_sales,
           COUNT(*) FILTER (WHERE o.created_at >= now() - interval '30 days')::int AS d30_orders,
           COALESCE(SUM(o.total) FILTER (WHERE o.created_at >= now() - interval '30 days'), 0)::int AS d30_sales,
           COUNT(*)::int AS all_orders,
           COALESCE(SUM(o.total), 0)::int AS all_sales
         FROM orders o CROSS JOIN b
         WHERE o.status <> 'cancelled'`
      ),
      pool.query(
        `SELECT
           COUNT(*) FILTER (WHERE status = 'pending')::int AS pending,
           COUNT(*) FILTER (WHERE payment_status = 'submitted' AND status <> 'cancelled')::int AS to_verify
         FROM orders`
      ),
      pool.query(
        `SELECT i.product_id,
           COALESCE(MAX(p.name->>'bn'), MAX(i.name)) AS name,
           SUM(i.qty)::int AS qty,
           SUM(i.qty * i.unit_price)::int AS revenue
         FROM order_items i
         JOIN orders o ON o.id = i.order_id
         LEFT JOIN products p ON p.id = i.product_id
         WHERE o.status <> 'cancelled'
         GROUP BY i.product_id
         ORDER BY qty DESC
         LIMIT 5`
      ),
      pool.query(
        `SELECT id, name->>'bn' AS name, stock
         FROM products
         WHERE active = true AND stock <= 5
         ORDER BY stock, id
         LIMIT 20`
      ),
    ]);

    return NextResponse.json({
      sales: sales.rows[0],
      alerts: alerts.rows[0],
      top: top.rows,
      low: low.rows,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
