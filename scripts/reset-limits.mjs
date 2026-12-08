import pg from "pg";

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
await client.query("DELETE FROM rate_limits");
console.log("সীমা মুছে ফেলা হয়েছে ✓");
await client.end();
