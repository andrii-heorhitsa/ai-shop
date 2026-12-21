import { ButtonLink } from "@/components/button";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/products/schema";
import styles from "./featured-products.module.css";

type FeaturedProductsViewProps = {
  products: Product[];
};

export function FeaturedProductsView({ products }: FeaturedProductsViewProps) {
  return (
    <section className={styles.section} aria-labelledby="featured-heading">
      <h2 id="featured-heading" className={styles.heading}>
        Featured Products
      </h2>
      <ul className={styles.list}>
        {products.map((product) => (
          <li key={product.id} className={styles.item}>
            <ProductCard
              id={product.id}
              title={product.title}
              thumbnail={product.thumbnail}
              rating={product.rating}
              price={product.price}
            />
          </li>
        ))}
      </ul>
      <ButtonLink href="/products" variant="outline" className={styles.viewAll}>
        View All
      </ButtonLink>
    </section>
  );
}
