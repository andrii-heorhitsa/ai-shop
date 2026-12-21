import type { ProductDetail } from "@/lib/products/schema";

export type OrderStatus = "available" | "out-of-stock" | "below-minimum";

export type OrderLimits = {
  min: number;
  max: number;
  status: OrderStatus;
};

/**
 * Quantity limits for the selector. Some DummyJSON products have a
 * minimum order bigger than the stock (e.g. min 46, stock 10): they
 * can't be ordered, so they are treated as not available.
 */
export function getOrderLimits(
  product: Pick<ProductDetail, "stock" | "minimumOrderQuantity">,
): OrderLimits {
  const min = Math.max(1, product.minimumOrderQuantity ?? 1);
  const max = product.stock;

  if (max <= 0) {
    return { min, max, status: "out-of-stock" };
  }
  if (min > max) {
    return { min, max, status: "below-minimum" };
  }
  return { min, max, status: "available" };
}
