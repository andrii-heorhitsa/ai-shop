import type { Metadata } from "next";
import { ProductGrid } from "@/features/product-grid";
import { getProducts } from "@/lib/products/get-products";
import styles from "./page.module.css";

const PRODUCTS_COUNT = 30;

export const metadata: Metadata = {
  title: "All Products | AI Shop",
};

export default async function ProductsPage() {
  const products = await getProducts(PRODUCTS_COUNT);
  const countLabel = `Showing ${products.length} ${
    products.length === 1 ? "product" : "products"
  }`;

  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1 className={styles.title}>All Products</h1>
        <p className={styles.count}>{countLabel}</p>
      </div>
      <ProductGrid products={products} />
    </main>
  );
}
