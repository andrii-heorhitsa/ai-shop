import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ProductDetail } from "@/lib/products/schema";
import { ProductDetailsView } from "./product-details.view";

const product: ProductDetail = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  price: 9.99,
  category: "beauty",
  thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.webp",
  rating: 4.5,
  description: "A volumizing and lengthening mascara.",
  images: ["https://cdn.dummyjson.com/product-images/1/1.webp"],
  stock: 99,
  minimumOrderQuantity: 2,
  reviews: [
    {
      rating: 5,
      comment: "Highly impressed!",
      date: "2026-08-14T09:41:02.053Z",
      reviewerName: "Eleanor Collins",
    },
  ],
};

describe("ProductDetailsView", () => {
  it("shows the title as h1, the price and the description", () => {
    render(<ProductDetailsView product={product} />);

    expect(
      screen.getByRole("heading", { level: 1, name: product.title }),
    ).toBeInTheDocument();
    expect(screen.getByText("$9.99")).toBeInTheDocument();
    expect(screen.getByText(product.description)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeEnabled();
    // Quantity starts at the minimum order quantity.
    expect(screen.getByRole("status")).toHaveTextContent("2");
  });

  it("disables ordering when the product is out of stock", () => {
    render(<ProductDetailsView product={{ ...product, stock: 0 }} />);

    expect(screen.getByRole("button", { name: "Out of stock" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Increase quantity" }),
    ).toBeDisabled();
  });

  it("disables ordering when the minimum order is bigger than the stock", () => {
    render(
      <ProductDetailsView
        product={{ ...product, stock: 10, minimumOrderQuantity: 46 }}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Not available" }),
    ).toBeDisabled();
    expect(
      screen.getByText("Minimum order is 46, only 10 left."),
    ).toBeInTheDocument();
  });
});
