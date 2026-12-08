import pg from "pg";

const email = (process.argv[2] || "").trim().toLowerCase();
if (!email) {
  console.log("ইমেইল দিন");
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
const r = await client.query(
  "UPDATE users SET role = 'admin' WHERE email = $1 RETURNING email",
  [email]
);
console.log(r.rowCount ? "অ্যাডমিন করা হয়েছে ✓" : "এই ইমেইলে কোনো অ্যাকাউন্ট নেই");
await client.end();
