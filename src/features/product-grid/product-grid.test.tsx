import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Product } from "@/lib/products/schema";
import { ProductGridView } from "./product-grid.view";

function makeProduct(id: number): Product {
  return {
    id,
    title: `Product ${id}`,
    price: 10 + id,
    category: "beauty",
    thumbnail: `https://cdn.dummyjson.com/product-images/${id}/thumbnail.webp`,
    rating: 4.5,
  };
}

describe("ProductGrid", () => {
  it("renders one card per product", () => {
    const products = [makeProduct(1), makeProduct(2), makeProduct(3)];
    render(<ProductGridView products={products} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(
      screen.getByRole("heading", { name: "Product 2" }),
    ).toBeInTheDocument();
  });

  it("shows a message and no list when there are no products", () => {
    render(<ProductGridView products={[]} />);

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.getByText("No products found.")).toBeInTheDocument();
  });
});
