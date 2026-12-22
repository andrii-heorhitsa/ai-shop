import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Newsletter } from "./index";

describe("Newsletter", () => {
  it("renders an h2, a labelled email input and a submit button", () => {
    render(<Newsletter />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Stay up to date about our latest offers",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();

    const input = screen.getByLabelText("Email address");
    expect(input).toHaveAttribute("type", "email");
    expect(input).toBeRequired();
    expect(
      screen.getByRole("button", { name: "Subscribe to Newsletter" }),
    ).toHaveAttribute("type", "submit");
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("shows a thank-you message and hides the form after a valid submit", () => {
    render(<Newsletter />);

    const input = screen.getByLabelText("Email address");
    fireEvent.change(input, { target: { value: "test@example.com" } });
    fireEvent.submit(input.closest("form")!);

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Thanks! You're on the list.");
    // Focus moves to the message instead of falling back to <body>
    expect(status).toHaveFocus();
    expect(screen.queryByLabelText("Email address")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Subscribe to Newsletter" }),
    ).not.toBeInTheDocument();
  });
});
