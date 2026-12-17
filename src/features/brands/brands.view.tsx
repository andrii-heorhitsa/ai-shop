import styles from "./brands.module.css";

type BrandsViewProps = {
  brands: readonly string[];
};

export function BrandsView({ brands }: BrandsViewProps) {
  return (
    <section className={styles.brands} aria-label="Brands">
      <ul className={styles.list}>
        {brands.map((brand) => (
          <li key={brand} className={styles.item}>
            {brand}
          </li>
        ))}
      </ul>
    </section>
  );
}
