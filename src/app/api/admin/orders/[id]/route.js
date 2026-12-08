import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
const PAY = ["unpaid", "submitted", "verified", "rejected"];

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

// অর্ডারের অবস্থা বা পেমেন্টের অবস্থা বদলানো (শুধু অ্যাডমিন)
export async function PATCH(request, { params }) {
  const admin = await requireAdmin();
  if (!admin) return fail("forbidden", 403);

  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId)) return fail("id");

  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }

  const status = b.status === undefined ? null : String(b.status);
  const pay = b.paymentStatus === undefined ? null : String(b.paymentStatus);
  if (status !== null && !STATUSES.includes(status)) return fail("status");
  if (pay !== null && !PAY.includes(pay)) return fail("pay");
  if (status === null && pay === null) return fail("empty");

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      "SELECT id, status, payment_status FROM orders WHERE id = $1 FOR UPDATE",
      [orderId]
    );
    const cur = rows[0];
    if (!cur) {
      await client.query("ROLLBACK");
      return fail("notfound", 404);
    }

    let newStatus = status ?? cur.status;
    const newPay = pay ?? cur.payment_status;

    // পেমেন্ট নিশ্চিত হলে অপেক্ষমান অর্ডার নিজে "নিশ্চিত" হয়ে যায়
    if (pay === "verified" && status === null && cur.status === "pending") {
      newStatus = "confirmed";
    }

    // বাতিল অর্ডার আর বদলানো যায় না
    if (cur.status === "cancelled" && newStatus !== "cancelled") {
      await client.query("ROLLBACK");
      return fail("locked", 409);
    }

    // বাতিল করলে স্টক ফিরে আসে
    if (cur.status !== "cancelled" && newStatus === "cancelled") {
      await client.query(
        `UPDATE products p
           SET stock = p.stock + i.qty, sold = GREATEST(p.sold - i.qty, 0)
         FROM (
           SELECT product_id, SUM(qty)::int AS qty
           FROM order_items WHERE order_id = $1 GROUP BY product_id
         ) i
         WHERE p.id = i.product_id`,
        [orderId]
      );
    }

    await client.query(
      "UPDATE orders SET status = $2, payment_status = $3 WHERE id = $1",
      [orderId, newStatus, newPay]
    );
    await client.query("COMMIT");
    return NextResponse.json({ ok: true, status: newStatus, paymentStatus: newPay });
  } catch (e) {
    await client.query("ROLLBACK");
    console.error(e);
    return fail("server", 500);
  } finally {
    client.release();
  }
}
