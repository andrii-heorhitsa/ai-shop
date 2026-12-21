"use client";

import { useState } from "react";
import { ImageGalleryView } from "./image-gallery.view";

type ImageGalleryProps = {
  images: string[];
  alt: string;
};

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <ImageGalleryView
      images={images}
      alt={alt}
      selectedIndex={selectedIndex}
      onSelect={setSelectedIndex}
    />
  );
}
