import { Suspense } from "react";
import ProductView from "@/components/ProductView";
import { products } from "@/lib/products";

export const metadata = {
  title: "পণ্য | StyleBD",
};

// সব পণ্যের নম্বর আগে থেকে জানানো, যাতে পেজগুলো আগেই তৈরি করা যায়
export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

async function Content({ params }) {
  const { id } = await params;
  return <ProductView id={Number(id)} />;
}

export default function ProductPage({ params }) {
  return (
    <Suspense fallback={null}>
      <Content params={params} />
    </Suspense>
  );
}
