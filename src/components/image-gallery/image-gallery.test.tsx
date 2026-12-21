import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ImageGallery } from "./index";

const images = [
  "https://cdn.dummyjson.com/product-images/1/1.webp",
  "https://cdn.dummyjson.com/product-images/1/2.webp",
  "https://cdn.dummyjson.com/product-images/1/3.webp",
];

describe("ImageGallery", () => {
  it("shows the clicked thumbnail as the big image", () => {
    render(<ImageGallery images={images} alt="Mascara" />);

    const bigImage = () => screen.getByAltText("Mascara");
    expect(bigImage().getAttribute("src")).toContain(
      encodeURIComponent(images[0]),
    );

    const second = screen.getByRole("button", { name: "Show image 2 of 3" });
    fireEvent.click(second);

    expect(bigImage().getAttribute("src")).toContain(
      encodeURIComponent(images[1]),
    );
    expect(second).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "Show image 1 of 3" }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("hides the thumbnails when there is only one image", () => {
    render(<ImageGallery images={[images[0]]} alt="Mascara" />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
