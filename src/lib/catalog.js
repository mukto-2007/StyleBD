import { pool } from "@/lib/db";

// ডাটাবেসের সারিকে আগের পণ্যের চেহারায় আনা
export function mapProduct(r) {
  return {
    id: r.id,
    emoji: r.emoji,
    images: r.images,
    category: r.category,
    name: r.name,
    desc: r.description,
    price: r.price,
    oldPrice: r.old_price,
    sizes: r.sizes,
    colors: r.colors,
    stock: r.stock,
    sold: r.sold,
    added: r.added,
    tags: r.tags,
  };
}

// সব সক্রিয় পণ্য ও ক্যাটাগরি
export async function getCatalog() {
  const [p, c] = await Promise.all([
    pool.query("SELECT * FROM products WHERE active = true ORDER BY id"),
    pool.query("SELECT key, icon, bn, en FROM categories ORDER BY sort, key"),
  ]);
  return { products: p.rows.map(mapProduct), categories: c.rows };
}
