import pg from "pg";
import { products, categories } from "../src/lib/products.js";

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

await client.query(`
CREATE TABLE IF NOT EXISTS categories (
  key TEXT PRIMARY KEY,
  icon TEXT NOT NULL DEFAULT '🏷️',
  bn TEXT NOT NULL,
  en TEXT NOT NULL,
  sort INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  emoji TEXT NOT NULL DEFAULT '🛍️',
  images JSONB NOT NULL DEFAULT '[]',
  category TEXT NOT NULL REFERENCES categories(key) ON UPDATE CASCADE,
  name JSONB NOT NULL,
  description JSONB NOT NULL,
  price INTEGER NOT NULL,
  old_price INTEGER,
  sizes JSONB NOT NULL DEFAULT '[]',
  colors JSONB NOT NULL DEFAULT '[]',
  stock INTEGER NOT NULL DEFAULT 0,
  sold INTEGER NOT NULL DEFAULT 0,
  added INTEGER NOT NULL DEFAULT 0,
  tags JSONB NOT NULL DEFAULT '[]',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
`);

// টেবিল খালি থাকলেই নমুনা পণ্য তোলা হয়
const { rows } = await client.query("SELECT count(*)::int AS n FROM products");
if (rows[0].n === 0) {
  let i = 0;
  for (const c of categories) {
    await client.query(
      "INSERT INTO categories (key, icon, bn, en, sort) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (key) DO NOTHING",
      [c.key, c.icon, c.bn, c.en, i++]
    );
  }
  for (const p of products) {
    await client.query(
      "INSERT INTO products (id, emoji, images, category, name, description, price, old_price, sizes, colors, stock, sold, added, tags) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)",
      [
        p.id, p.emoji, JSON.stringify(p.images), p.category,
        JSON.stringify(p.name), JSON.stringify(p.desc),
        p.price, p.oldPrice ?? null,
        JSON.stringify(p.sizes), JSON.stringify(p.colors),
        p.stock, p.sold, p.added, JSON.stringify(p.tags),
      ]
    );
  }
  await client.query("SELECT setval(pg_get_serial_sequence('products', 'id'), (SELECT max(id) FROM products))");
  console.log("নমুনা পণ্য ও ক্যাটাগরি তোলা হয়েছে ✓");
} else {
  console.log("পণ্য আগেই আছে, নতুন করে তোলা হয়নি ✓");
}
await client.end();
