import { ButtonLink } from "@/components/button";
import styles from "./hero.module.css";

export function HeroView() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 className={styles.title}>Find products that match your style</h1>
          <p className={styles.text}>
            Browse through our diverse range of carefully selected products,
            from beauty and fashion to tech and home, and ask our AI assistant
            to help you find the right one.
          </p>
          <ButtonLink href="/products" className={styles.button}>
            Shop Now
          </ButtonLink>
        </div>
        {/* Placeholder for the hero photo, will be replaced later */}
        <div className={styles.placeholder} aria-hidden="true" />
      </div>
    </section>
  );
}
