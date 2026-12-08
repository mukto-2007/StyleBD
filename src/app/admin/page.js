import AdminOrders from "@/components/AdminOrders";

// সার্চ ইঞ্জিনে যেন না আসে
export const metadata = {
  title: "অ্যাডমিন | StyleBD",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminOrders />;
}
