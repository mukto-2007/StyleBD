import { Suspense } from "react";
import ShopView from "@/components/ShopView";

export const metadata = {
  title: "শপ | StyleBD",
  description: "StyleBD-এর সব পোশাক ও অ্যাকসেসরিজ দেখুন, খুঁজুন ও ফিল্টার করুন।",
};

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopView />
    </Suspense>
  );
}
