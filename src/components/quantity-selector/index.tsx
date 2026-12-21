"use client";

import { useState } from "react";
import { QuantitySelectorView } from "./quantity-selector.view";

type QuantitySelectorProps = {
  min: number;
  max: number;
  disabled?: boolean;
};

export function QuantitySelector({
  min,
  max,
  disabled = false,
}: QuantitySelectorProps) {
  const [value, setValue] = useState(min);

  return (
    <QuantitySelectorView
      value={value}
      min={min}
      max={max}
      disabled={disabled}
      onDecrease={() => setValue((current) => Math.max(min, current - 1))}
      onIncrease={() => setValue((current) => Math.min(max, current + 1))}
    />
  );
}
