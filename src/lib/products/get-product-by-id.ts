import { cacheLife } from "next/cache";
import { ProductDetailSchema, type ProductDetail } from "./schema";

const API_URL = "https://dummyjson.com/products";

/** Returns the product, or `null` when DummyJSON answers 404. */
export async function getProductById(
  id: number,
): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API_URL}/${id}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Failed to load product ${id}: HTTP ${res.status}`);
  }

  const data: unknown = await res.json();
  return ProductDetailSchema.parse(data);
}
