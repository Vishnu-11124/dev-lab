import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom";
import Greet from "./Greet";

describe("Greet Component", () => {
  it("renders with default value", () => {
    render(<Greet />);

    expect(screen.getByText(/Hai welcome, Alice/i)).toBeInTheDocument();
  });

  it("renders with props value", () => {
    render(<Greet name="Harry" />);

    expect(screen.getByText(/Hai welcome, Harry/i)).toBeInTheDocument();
  });
});
