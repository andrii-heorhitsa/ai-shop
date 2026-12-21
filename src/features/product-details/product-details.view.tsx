import { ImageGallery } from "@/components/image-gallery";
import { QuantitySelector } from "@/components/quantity-selector";
import { Rating } from "@/components/rating";
import { Tabs } from "@/components/tabs";
import { formatPrice } from "@/lib/format";
import type { ProductDetail } from "@/lib/products/schema";
import { buildFaqs } from "./faqs";
import { getOrderLimits } from "./order-limits";
import { ProductReviews } from "./product-reviews";
import { ProductSpecs } from "./product-specs";
import styles from "./product-details.module.css";

type ProductDetailsViewProps = {
  product: ProductDetail;
};

const BUTTON_LABELS = {
  available: "Add to Cart",
  "out-of-stock": "Out of stock",
  "below-minimum": "Not available",
} as const;

export function ProductDetailsView({ product }: ProductDetailsViewProps) {
  const limits = getOrderLimits(product);
  const isAvailable = limits.status === "available";
  const images =
    product.images.length > 0 ? product.images : [product.thumbnail];

  return (
    <div className={styles.details}>
      <section className={styles.top} aria-label="Product">
        <ImageGallery images={images} alt={product.title} />

        <div className={styles.info}>
          <h1 className={styles.title}>{product.title}</h1>
          <Rating value={product.rating} size="lg" />
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.purchase}>
            {limits.status === "below-minimum" && (
              <p className={styles.note}>
                Minimum order is {limits.min}, only {limits.max} left.
              </p>
            )}
            <div className={styles.actions}>
              <QuantitySelector
                min={limits.min}
                max={Math.max(limits.min, limits.max)}
                disabled={!isAvailable}
              />
              {/* No cart in v1: the button does nothing yet. */}
              <button
                type="button"
                className={styles.addToCart}
                disabled={!isAvailable}
              >
                {BUTTON_LABELS[limits.status]}
              </button>
            </div>
          </div>
        </div>
      </section>

      <Tabs
        label="Product information"
        tabs={[
          {
            id: "details",
            label: "Product Details",
            content: <ProductSpecs product={product} />,
          },
          {
            id: "reviews",
            label: "Rating & Reviews",
            content: <ProductReviews reviews={product.reviews} />,
          },
          {
            id: "faqs",
            label: "FAQs",
            content: (
              <dl className={styles.faqs}>
                {buildFaqs(product).map((faq) => (
                  <div key={faq.question} className={styles.faq}>
                    <dt className={styles.question}>{faq.question}</dt>
                    <dd className={styles.muted}>{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            ),
          },
        ]}
      />
    </div>
  );
}
