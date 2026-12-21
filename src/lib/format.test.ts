import { describe, expect, it } from "vitest";
import { formatDate, formatPrice } from "./format";

describe("format", () => {
  it("formats a price in USD", () => {
    expect(formatPrice(9.99)).toBe("$9.99");
  });

  it("formats an ISO date like August 14, 2026", () => {
    expect(formatDate("2026-08-14T09:41:02.053Z")).toBe("August 14, 2026");
  });

  it.each(["", "n/a"])("returns null for the invalid date %j", (value) => {
    expect(formatDate(value)).toBeNull();
  });
});
