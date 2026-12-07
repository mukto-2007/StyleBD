import pg from "pg";

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });

const sql = `
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_status TEXT NOT NULL DEFAULT 'unpaid';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_trx_id TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_sender TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_trx ON orders(payment_trx_id) WHERE payment_trx_id IS NOT NULL;
`;

await client.connect();
await client.query(sql);
console.log("পেমেন্টের ঘর যোগ হয়েছে ✓");
await client.end();
