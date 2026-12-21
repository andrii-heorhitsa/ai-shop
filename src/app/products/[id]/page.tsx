import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/features/product-details";
import { getProductById } from "@/lib/products/get-product-by-id";
import { getProducts } from "@/lib/products/get-products";
import styles from "./page.module.css";

const PRERENDERED_PRODUCTS_COUNT = 30;

/** "12" -> 12; "0", "-1", "1.5", "abc", "012" -> null */
function parseProductId(value: string): number | null {
  return /^[1-9]\d*$/.test(value) ? Number(value) : null;
}

// With cacheComponents, params are known at build time only for these ids:
// the products listed on /products are prerendered. Other ids are rendered
// on their first visit and then cached.
export async function generateStaticParams() {
  const products = await getProducts(PRERENDERED_PRODUCTS_COUNT);
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  const productId = parseProductId(id);
  const product = productId ? await getProductById(productId) : null;

  return {
    title: product
      ? `${product.title} | AI Shop`
      : "Product not found | AI Shop",
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[id]">) {
  const { id } = await params;
  const productId = parseProductId(id);
  if (!productId) notFound();

  const product = await getProductById(productId);
  if (!product) notFound();

  return (
    <main className={styles.page}>
      <ProductDetails product={product} />
    </main>
  );
}
