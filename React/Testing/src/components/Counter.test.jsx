import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter";

describe("Counter Component", () => {
  it("renders with initial value 0", () => {
    render(<Counter />);

    expect(screen.getByText(/0/i)).toBeInTheDocument();
  });

  it("renders with initial value increment by 1", async () => {
    render(<Counter />);
    const incrementButton = screen.getByText("Increase");
    await userEvent.click(incrementButton);
    expect(screen.getByText(/1/i)).toBeInTheDocument();
  });

  it("renders with initial value decrement by 1", async () => {
    render(<Counter />);
    const decrementButton = screen.getByText("Decrease");
    await userEvent.click(decrementButton);
    expect(screen.getByText(/-1/i)).toBeInTheDocument();
  });
});
