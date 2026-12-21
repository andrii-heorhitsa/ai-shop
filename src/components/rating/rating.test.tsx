import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Rating } from "./rating.view";

describe("Rating", () => {
  it("shows the rating as text for screen readers and as 4.9/5", () => {
    const { container } = render(<Rating value={4.94} />);

    expect(screen.getByText("Rating 4.9 out of 5")).toBeInTheDocument();
    expect(container).toHaveTextContent("4.9/5");
  });

  it("can hide the number next to the stars", () => {
    const { container } = render(<Rating value={3} showValue={false} />);

    expect(container).not.toHaveTextContent("3/5");
  });
});
