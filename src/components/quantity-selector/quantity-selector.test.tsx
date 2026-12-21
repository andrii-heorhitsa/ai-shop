import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QuantitySelector } from "./index";

describe("QuantitySelector", () => {
  it("changes the number with + and − and stops at the limits", () => {
    render(<QuantitySelector min={2} max={3} />);

    const value = screen.getByRole("status");
    const decrease = screen.getByRole("button", { name: "Decrease quantity" });
    const increase = screen.getByRole("button", { name: "Increase quantity" });

    // Starts at the minimum, so "−" is disabled.
    expect(value).toHaveTextContent("2");
    expect(decrease).toBeDisabled();

    fireEvent.click(increase);
    expect(value).toHaveTextContent("3");
    expect(increase).toBeDisabled();

    // Clicking a disabled button does nothing.
    fireEvent.click(increase);
    expect(value).toHaveTextContent("3");

    fireEvent.click(decrease);
    expect(value).toHaveTextContent("2");
    expect(decrease).toBeDisabled();
  });

  it("disables both buttons when disabled", () => {
    render(<QuantitySelector min={1} max={10} disabled />);

    expect(
      screen.getByRole("button", { name: "Decrease quantity" }),
    ).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Increase quantity" }),
    ).toBeDisabled();
  });
});
