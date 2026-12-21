import Image from "next/image";
import Link from "next/link";
import { Rating } from "@/components/rating";
import { formatPrice } from "@/lib/format";
import styles from "./product-card.module.css";

type ProductCardProps = {
  id: number;
  title: string;
  thumbnail: string;
  rating: number;
  price: number;
  /** next/image `sizes`; override it when the card is used in another layout. */
  sizes?: string;
};

const DEFAULT_SIZES = "(min-width: 1024px) 25vw, 200px";

export function ProductCard({
  id,
  title,
  thumbnail,
  rating,
  price,
  sizes = DEFAULT_SIZES,
}: ProductCardProps) {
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
      <h3 className={styles.title}>
        {/* One link; its ::after overlay makes the whole card clickable. */}
        <Link href={`/products/${id}`} className={styles.link}>
          {title}
        </Link>
      </h3>
      <Rating value={rating} />
      <p className={styles.price}>{formatPrice(price)}</p>
    </article>
  );
}
