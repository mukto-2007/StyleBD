import { getUser } from "@/lib/auth";

// অ্যাডমিন হলে তার তথ্য, না হলে null
export async function requireAdmin() {
  const u = await getUser();
  return u && u.role === "admin" ? u : null;
}
