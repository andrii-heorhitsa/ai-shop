import Image from "next/image";
import styles from "./product-card.module.css";

type ProductCardProps = {
  title: string;
  thumbnail: string;
  rating: number;
  price: number;
  /** next/image `sizes`; override it when the card is used in another layout. */
  sizes?: string;
};

const DEFAULT_SIZES = "(min-width: 1024px) 25vw, 200px";

const MAX_RATING = 5;

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function ProductCard({
  title,
  thumbnail,
  rating,
  price,
  sizes = DEFAULT_SIZES,
}: ProductCardProps) {
  // Keep the rating in 0..MAX_RATING so bad API data cannot break the render.
  const safeRating = Math.min(MAX_RATING, Math.max(0, rating));
  const roundedRating = Math.round(safeRating * 10) / 10;
  // Round down so the stars never show more than the real rating.
  const fullStars = Math.floor(safeRating);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={thumbnail}
          alt={title}
          fill
          sizes={sizes}
          className={styles.image}
        />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.rating}>
        <span className="sr-only">
          Rating {roundedRating} out of {MAX_RATING}
        </span>
        <span className={styles.stars} aria-hidden="true">
          {"★".repeat(fullStars)}
          <span className={styles.starsEmpty}>
            {"★".repeat(MAX_RATING - fullStars)}
          </span>
        </span>
        <span aria-hidden="true">
          {roundedRating}
          <span className={styles.ratingMax}>/{MAX_RATING}</span>
        </span>
      </p>
      <p className={styles.price}>{priceFormatter.format(price)}</p>
    </article>
  );
}
