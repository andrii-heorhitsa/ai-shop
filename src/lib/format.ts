const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// UTC so the server and the browser always show the same day.
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

/** 9.99 -> "$9.99" */
export function formatPrice(usd: number): string {
  return priceFormatter.format(usd);
}

/**
 * "2025-04-30T09:41:02.053Z" -> "April 30, 2025".
 * Returns null for a string that is not a valid date, so bad API data
 * cannot crash the render (Intl throws on an invalid Date).
 */
export function formatDate(iso: string): string | null {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : dateFormatter.format(date);
}
