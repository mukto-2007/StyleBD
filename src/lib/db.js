import { Pool } from "pg";

// ডাটাবেসের সংযোগ। DATABASE_URL আসে .env.local থেকে।
const g = globalThis;

export const pool =
  g.pgPool ?? new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });

if (process.env.NODE_ENV !== "production") g.pgPool = pool;
