import { ButtonLink } from "@/components/button";
import styles from "./not-found.module.css";

export default function ProductNotFound() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Product not found</h1>
      <p className={styles.text}>
        This product does not exist or is no longer available.
      </p>
      <ButtonLink href="/products">Back to all products</ButtonLink>
    </main>
  );
}
