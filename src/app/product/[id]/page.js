import { Suspense } from "react";
import ProductView from "@/components/ProductView";

export const metadata = {
  title: "পণ্য | StyleBD",
};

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
