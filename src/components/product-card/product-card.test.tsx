import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductCard } from "./product-card.view";

const product = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.webp",
  rating: 4.94,
  price: 9.99,
};

describe("ProductCard", () => {
  it("shows the title, the price in USD and the image alt text", () => {
    render(<ProductCard {...product} />);

    expect(
      screen.getByRole("heading", { name: product.title }),
    ).toBeInTheDocument();
    expect(screen.getByText("$9.99")).toBeInTheDocument();
    expect(screen.getByAltText(product.title)).toBeInTheDocument();
  });

  it("links to the product page", () => {
    render(<ProductCard {...product} />);

    expect(screen.getByRole("link", { name: product.title })).toHaveAttribute(
      "href",
      "/products/1",
    );
  });

  it("shows the rating as text for screen readers", () => {
    render(<ProductCard {...product} />);

    expect(screen.getByText("Rating 4.9 out of 5")).toBeInTheDocument();
  });

  it.each([
    { rating: 7, expected: "Rating 5 out of 5" },
    { rating: -1, expected: "Rating 0 out of 5" },
  ])("does not crash on rating $rating outside 0-5", ({ rating, expected }) => {
    render(<ProductCard {...product} rating={rating} />);

    expect(screen.getByText(expected)).toBeInTheDocument();
  });
});
