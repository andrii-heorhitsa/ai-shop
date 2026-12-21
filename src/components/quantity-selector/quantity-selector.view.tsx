import styles from "./quantity-selector.module.css";

type QuantitySelectorViewProps = {
  value: number;
  min: number;
  max: number;
  disabled: boolean;
  onDecrease: () => void;
  onIncrease: () => void;
};

export function QuantitySelectorView({
  value,
  min,
  max,
  disabled,
  onDecrease,
  onIncrease,
}: QuantitySelectorViewProps) {
  return (
    <div className={styles.selector} role="group" aria-label="Quantity">
      <button
        type="button"
        className={styles.button}
        aria-label="Decrease quantity"
        disabled={disabled || value <= min}
        onClick={onDecrease}
      >
        <span aria-hidden="true">−</span>
      </button>
      <output className={styles.value} aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={styles.button}
        aria-label="Increase quantity"
        disabled={disabled || value >= max}
        onClick={onIncrease}
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
