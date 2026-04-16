import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import Logo from "@/components/Logo";

describe("Logo component", () => {
  it("renders the inline SVG with accessible label by default", () => {
    render(<Logo />);
    const svg = screen.getByLabelText("Lucas Construction");
    expect(svg).toBeInTheDocument();
  });

  it("renders with a custom title when provided", () => {
    render(<Logo title="Lucas Construction (white)" />);
    const svg = screen.getByLabelText("Lucas Construction (white)");
    expect(svg).toBeInTheDocument();
  });
});
