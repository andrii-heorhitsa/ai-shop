import { NewsletterForm } from "./newsletter-form";
import styles from "./newsletter.module.css";

export function NewsletterView() {
  return (
    <section className={styles.section} aria-labelledby="newsletter-title">
      <div className={styles.inner}>
        <div className={styles.box}>
          <h2 id="newsletter-title" className={styles.title}>
            Stay up to date about our latest offers
          </h2>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
