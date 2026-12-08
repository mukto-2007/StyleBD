"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const tabs = [
  { href: "/admin", label: "অর্ডার" },
  { href: "/admin/products", label: "পণ্য" },
  { href: "/admin/categories", label: "ক্যাটাগরি" },
  { href: "/admin/customers", label: "কাস্টমার" },
  { href: "/admin/report", label: "রিপোর্ট" },
];

// শুধু অ্যাডমিন দেখবে
export default function AdminNav() {
  const { user } = useAuth();
  const path = usePathname();
  if (!user || user.role !== "admin") return null;

  return (
    <div className="border-b bg-gray-50">
      <div className="mx-auto flex max-w-4xl gap-2 overflow-x-auto px-4 py-2">
        {tabs.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={
              "whitespace-nowrap rounded-full px-4 py-1.5 text-sm " +
              (path === t.href ? "bg-brand-black text-brand-white" : "border border-gray-300")
            }
          >
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
