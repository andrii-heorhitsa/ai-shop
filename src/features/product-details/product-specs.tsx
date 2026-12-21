import type { ProductDetail } from "@/lib/products/schema";
import styles from "./product-details.module.css";

type ProductSpecsProps = {
  product: ProductDetail;
};

export function ProductSpecs({ product }: ProductSpecsProps) {
  const { dimensions } = product;
  // DummyJSON gives no units for weight and dimensions, so none are added.
  const rows: [label: string, value: string | number | undefined][] = [
    ["Brand", product.brand],
    ["SKU", product.sku],
    ["Weight", product.weight],
    [
      "Dimensions",
      dimensions &&
        `${dimensions.width} × ${dimensions.height} × ${dimensions.depth}`,
    ],
    ["Warranty", product.warrantyInformation],
    ["Shipping", product.shippingInformation],
    ["Return policy", product.returnPolicy],
    ["Stock", product.stock],
  ];

  return (
    <dl className={styles.specs}>
      {rows
        .filter(([, value]) => value !== undefined && value !== "")
        .map(([label, value]) => (
          <div key={label} className={styles.specRow}>
            <dt className={styles.specLabel}>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  );
}
