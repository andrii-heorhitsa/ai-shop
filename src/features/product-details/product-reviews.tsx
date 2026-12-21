import { Rating } from "@/components/rating";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/products/schema";
import styles from "./product-details.module.css";

type ProductReviewsProps = {
  reviews: Review[];
};

export function ProductReviews({ reviews }: ProductReviewsProps) {
  return (
    <>
      <h2 className={styles.panelHeading}>
        All Reviews <span className={styles.count}>({reviews.length})</span>
      </h2>
      {reviews.length === 0 ? (
        <p className={styles.muted}>No reviews yet.</p>
      ) : (
        <ul className={styles.reviews}>
          {reviews.map((review, index) => {
            const postedOn = formatDate(review.date);
            return (
              <li
                key={`${review.reviewerName}-${review.date}-${index}`}
                className={styles.review}
              >
                <Rating value={review.rating} showValue={false} />
                <p className={styles.reviewer}>{review.reviewerName}</p>
                <p className={styles.comment}>“{review.comment}”</p>
                {postedOn && (
                  <p className={styles.muted}>
                    Posted on <time dateTime={review.date}>{postedOn}</time>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
