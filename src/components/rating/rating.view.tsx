import styles from "./rating.module.css";

type RatingProps = {
  value: number;
  size?: "sm" | "lg";
  /** Show the "4.5/5" text next to the stars. */
  showValue?: boolean;
};

const MAX_RATING = 5;

export function Rating({ value, size = "sm", showValue = true }: RatingProps) {
  // Keep the rating in 0..MAX_RATING so bad API data cannot break the render.
  const safeRating = Math.min(MAX_RATING, Math.max(0, value));
  const roundedRating = Math.round(safeRating * 10) / 10;
  // Round down so the stars never show more than the real rating.
  const fullStars = Math.floor(safeRating);

  return (
    <p className={`${styles.rating} ${styles[size]}`}>
      <span className="sr-only">
        Rating {roundedRating} out of {MAX_RATING}
      </span>
      <span className={styles.stars} aria-hidden="true">
        {"★".repeat(fullStars)}
        <span className={styles.starsEmpty}>
          {"★".repeat(MAX_RATING - fullStars)}
        </span>
      </span>
      {showValue && (
        <span aria-hidden="true">
          {roundedRating}
          <span className={styles.max}>/{MAX_RATING}</span>
        </span>
      )}
    </p>
  );
}
