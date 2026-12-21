import Image from "next/image";
import styles from "./image-gallery.module.css";

type ImageGalleryViewProps = {
  images: string[];
  alt: string;
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export function ImageGalleryView({
  images,
  alt,
  selectedIndex,
  onSelect,
}: ImageGalleryViewProps) {
  const selectedImage = images[selectedIndex] ?? images[0];

  return (
    <div className={styles.gallery}>
      <div className={styles.main}>
        {selectedImage && (
          <Image
            src={selectedImage}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            // The main product image is the LCP element.
            loading="eager"
            className={styles.mainImage}
          />
        )}
      </div>

      {images.length > 1 && (
        <ul className={styles.thumbnails}>
          {images.map((image, index) => {
            const isSelected = index === selectedIndex;
            return (
              <li key={image}>
                <button
                  type="button"
                  className={`${styles.thumbnail} ${isSelected ? styles.selected : ""}`}
                  aria-label={`Show image ${index + 1} of ${images.length}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(index)}
                >
                  {/* Decorative: the button label already describes it */}
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 150px, 30vw"
                    className={styles.thumbnailImage}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
