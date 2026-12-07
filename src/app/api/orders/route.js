import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { pool } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { products } from "@/lib/products";
import { DELIVERY } from "@/lib/config";
import { cleanPhone, isPhone } from "@/lib/validate";

function fail(code, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

// অর্ডার জমা নেওয়া
export async function POST(request) {
  let b;
  try {
    b = await request.json();
  } catch {
    return fail("server");
  }

  const name = String(b.name || "").trim();
  const phone = cleanPhone(String(b.phone || ""));
  const area = String(b.area || "");
  const address = String(b.address || "").trim();
  const note = String(b.note || "").trim().slice(0, 300);

  if (name.length < 3 || name.length > 80) return fail("name");
  if (!isPhone(phone)) return fail("phone");
  if (!Object.hasOwn(DELIVERY, area)) return fail("area");
  if (address.length < 10 || address.length > 300) return fail("address");
  if (!Array.isArray(b.items) || b.items.length === 0 || b.items.length > 30) return fail("items");

  // পেমেন্ট পদ্ধতি: cod, bkash বা nagad
  const method = String(b.method || "cod");
  if (!["cod", "bkash", "nagad"].includes(method)) return fail("method");
  let trx = null;
  let sender = null;
  if (method !== "cod") {
    trx = String(b.trxId || "").trim().toUpperCase();
    sender = cleanPhone(String(b.sender || ""));
    if (!/^[A-Z0-9]{8,14}$/.test(trx)) return fail("trx");
    if (!isPhone(sender)) return fail("sender");
  }
  const payStatus = method === "cod" ? "unpaid" : "submitted";

  // দাম ও স্টক সার্ভারে আবার হিসাব। ব্রাউজারের পাঠানো দামে ভরসা করা হয় না।
  const lines = [];
  let subtotal = 0;
  for (const it of b.items) {
    const p = products.find((x) => x.id === Number(it.id));
    const qty = Number(it.qty);
    if (!p || !Number.isInteger(qty) || qty < 1 || qty > p.stock) return fail("stock");
    const size = String(it.size);
    const color = p.colors[Number(it.colorIdx)];
    if (!p.sizes.includes(size) || !color) return fail("items");
    lines.push({ p, qty, size, color: color.en });
    subtotal += p.price * qty;
  }
  const fee = DELIVERY[area];
  const total = subtotal + fee;

  const user = await getUser(); // লগইন না থাকলে null, গেস্টও অর্ডার করতে পারবে
  const orderNo = "SBD-" + Date.now().toString(36).toUpperCase() + randomBytes(2).toString("hex").toUpperCase();

  // অর্ডার ও তার পণ্য একসাথে সেভ হবে, মাঝপথে ব্যর্থ হলে কিছুই সেভ হবে না
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      "INSERT INTO orders (order_no, user_id, customer_name, phone, area, address, note, subtotal, delivery_fee, total, payment_method, payment_status, payment_trx_id, payment_sender) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING id",
      [orderNo, user ? user.id : null, name, phone, area, address, note || null, subtotal, fee, total, method, payStatus, trx, sender]
    );
    for (const l of lines) {
      await client.query(
        "INSERT INTO order_items (order_id, product_id, name, size, color, qty, unit_price) VALUES ($1, $2, $3, $4, $5, $6, $7)",
        [rows[0].id, l.p.id, l.p.name.en, l.size, l.color, l.qty, l.p.price]
      );
    }
    await client.query("COMMIT");
    return NextResponse.json({ orderNo, subtotal, fee, total, method });
  } catch (e) {
    await client.query("ROLLBACK");
    // একই TrxID দিয়ে আগেই অর্ডার হয়ে থাকলে
    if (e.code === "23505") return fail("trxUsed", 409);
    console.error(e);
    return fail("server", 500);
  } finally {
    client.release();
  }
}

// লগইন করা ব্যবহারকারীর নিজের অর্ডারের তালিকা
export async function GET() {
  const user = await getUser();
  if (!user) return fail("login", 401);

  const { rows } = await pool.query(
    `SELECT o.order_no, o.status, o.subtotal, o.delivery_fee, o.total, o.payment_method, o.payment_status, o.created_at,
       COALESCE(
         json_agg(json_build_object(
           'product_id', i.product_id, 'name', i.name, 'size', i.size,
           'color', i.color, 'qty', i.qty, 'unit_price', i.unit_price
         )) FILTER (WHERE i.id IS NOT NULL), '[]'
       ) AS items
     FROM orders o
     LEFT JOIN order_items i ON i.order_id = o.id
     WHERE o.user_id = $1
     GROUP BY o.id
     ORDER BY o.created_at DESC
     LIMIT 50`,
    [user.id]
  );
  return NextResponse.json({ orders: rows });
}
