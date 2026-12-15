import { Pool } from "pg";

// ডাটাবেসের সংযোগ। DATABASE_URL আসে Netlify-র Environment variables থেকে।
// কপি-পেস্টের সময় ঢুকে যাওয়া স্পেস বা নতুন লাইন সরিয়ে নেওয়া হয়, নইলে ঠিকানা অবৈধ হয়ে যায়।
const g = globalThis;
const connectionString = (process.env.DATABASE_URL || "").replace(/\s+/g, "");

export const pool =
  g.pgPool ?? new Pool({ connectionString, max: 5 });

if (process.env.NODE_ENV !== "production") g.pgPool = pool;
