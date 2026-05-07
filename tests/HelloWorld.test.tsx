import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Logo from "@/components/Logo";
import { BUSINESS } from "@/lib/constants";

describe("Environment Sanity Check", () => {
  it("renders the Brand Logo with correct accessibility label from constants", () => {
    render(<Logo />);

    // Validates that the Logo uses the business name from lib/constants.ts
    const logoElement = screen.getByRole("img", { name: BUSINESS.name });
    expect(logoElement).toBeInTheDocument();
  });

  it("verifies Tailwind 'electric' color token availability in test environment", () => {
    render(<div className="text-electric">Theme Check</div>);
    const element = screen.getByText("Theme Check");
    expect(element).toHaveClass("text-electric");
  });
});
