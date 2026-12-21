import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tabs, type TabItem } from "./index";

const tabs: TabItem[] = [
  { id: "details", label: "Product Details", content: <p>Details text</p> },
  { id: "reviews", label: "Rating & Reviews", content: <p>Reviews text</p> },
  { id: "faqs", label: "FAQs", content: <p>FAQs text</p> },
];

describe("Tabs", () => {
  it("shows the clicked tab's panel and only one panel at a time", () => {
    render(<Tabs tabs={tabs} label="Product information" />);

    // `getAllByRole` skips hidden panels, so this counts visible ones.
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Details text");

    const reviewsTab = screen.getByRole("tab", { name: "Rating & Reviews" });
    fireEvent.click(reviewsTab);

    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Reviews text");
    expect(reviewsTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("tab", { name: "Product Details" }),
    ).toHaveAttribute("aria-selected", "false");
  });

  it("moves between tabs with the Left and Right arrow keys", () => {
    render(<Tabs tabs={tabs} label="Product information" />);

    const first = screen.getByRole("tab", { name: "Product Details" });
    fireEvent.keyDown(first, { key: "ArrowRight" });

    const second = screen.getByRole("tab", { name: "Rating & Reviews" });
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveFocus();

    // Left from the first tab wraps around to the last one.
    fireEvent.keyDown(second, { key: "ArrowLeft" });
    fireEvent.keyDown(first, { key: "ArrowLeft" });
    expect(screen.getByRole("tab", { name: "FAQs" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});
