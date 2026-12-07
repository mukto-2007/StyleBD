import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductSection from "@/components/ProductSection";
import WhyUs from "@/components/WhyUs";
import Reviews from "@/components/Reviews";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductSection tag="featured" />
      <ProductSection tag="new" />
      <ProductSection tag="best" />
      <WhyUs />
      <Reviews />
      <Newsletter />
    </>
  );
}
