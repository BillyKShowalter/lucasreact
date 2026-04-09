import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";

// Mock next/image to render a plain <img/> with props so tests can inspect src
vi.mock("next/image", () => ({
  __esModule: true,
  default: (props: ComponentProps<"img">) => {
    // return a simple img; spread props so alt/src are available
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

import Logo from "@/components/Logo";

describe("Logo component", () => {
  it("renders dark variant by default", () => {
    render(<Logo />);
    const img = screen.getByAltText("Lucas Construction") as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("src")).toBe("/images/logo.svg");
  });

  it("renders white variant when requested", () => {
    render(<Logo variant="white" />);
    const img = screen.getByAltText("Lucas Construction") as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("src")).toBe("/images/logo-white.svg");
  });
});
