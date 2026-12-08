import { Suspense } from "react";
import CheckoutView from "@/components/CheckoutView";

export const metadata = {
  title: "চেকআউট | StyleBD",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutView />
    </Suspense>
  );
}
