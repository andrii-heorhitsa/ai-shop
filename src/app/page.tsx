import { Chat } from "@/components/chat";
import { Brands } from "@/features/brands";
import { FeaturedProducts } from "@/features/featured-products";
import { Hero } from "@/features/hero";
import { getProducts } from "@/lib/products/get-products";

const FEATURED_PRODUCTS_COUNT = 4;

export default async function Home() {
  const products = await getProducts(FEATURED_PRODUCTS_COUNT, "laptops");

  return (
    <>
      <main>
        <Hero />
        <Brands />
        <FeaturedProducts products={products} />
      </main>
      <Chat />
    </>
  );
}
