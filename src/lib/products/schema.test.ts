import { describe, expect, it } from "vitest";
import { ProductDetailSchema, ProductSchema } from "./schema";

const validProduct = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  price: 9.99,
  category: "beauty",
  thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.webp",
  rating: 4.94,
};

describe("ProductSchema", () => {
  it("accepts a valid product", () => {
    const result = ProductSchema.safeParse(validProduct);
    expect(result.success).toBe(true);
  });

  it("rejects a product with a string price", () => {
    const result = ProductSchema.safeParse({ ...validProduct, price: "9.99" });
    expect(result.success).toBe(false);
  });
});

const requiredDetail = {
  ...validProduct,
  description: "A volumizing and lengthening mascara.",
  images: [
    "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
  ],
  stock: 99,
  reviews: [
    {
      rating: 5,
      comment: "Highly impressed!",
      date: "2025-04-30T09:41:02.053Z",
      reviewerName: "Eleanor Collins",
      reviewerEmail: "eleanor.collins@x.dummyjson.com",
    },
  ],
};

const fullDetail = {
  ...requiredDetail,
  brand: "Essence",
  sku: "BEA-ESS-ESS-001",
  weight: 4,
  dimensions: { width: 15.14, height: 13.08, depth: 22.99 },
  warrantyInformation: "1 week warranty",
  shippingInformation: "Ships in 3-5 business days",
  returnPolicy: "No return policy",
  minimumOrderQuantity: 48,
};

describe("ProductDetailSchema", () => {
  it("accepts a valid product and drops the reviewer email", () => {
    const result = ProductDetailSchema.safeParse(fullDetail);

    expect(result.success).toBe(true);
    expect(result.data?.reviews[0]).not.toHaveProperty("reviewerEmail");
  });

  it("accepts a product without the optional fields", () => {
    const result = ProductDetailSchema.safeParse(requiredDetail);
    expect(result.success).toBe(true);
  });

  it("rejects a product without a description", () => {
    const result = ProductDetailSchema.safeParse({
      ...fullDetail,
      description: undefined,
    });
    expect(result.success).toBe(false);
  });
});
