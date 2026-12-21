import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/products/schema";
import styles from "./product-grid.module.css";

type ProductGridViewProps = {
  products: Product[];
};

// Card width in the grid: 2 columns on mobile, 3 from 768px, 4 from 1024px.
const GRID_IMAGE_SIZES =
  "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

export function ProductGridView({ products }: ProductGridViewProps) {
  if (products.length === 0) {
    return <p className={styles.empty}>No products found.</p>;
  }

  return (
    <ul className={styles.grid}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            id={product.id}
            title={product.title}
            thumbnail={product.thumbnail}
            rating={product.rating}
            price={product.price}
            sizes={GRID_IMAGE_SIZES}
          />
        </li>
      ))}
    </ul>
  );
}
