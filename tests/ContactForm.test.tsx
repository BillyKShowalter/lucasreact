import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { ContactForm } from "@/components/ContactForm";

describe("ContactForm", () => {
  beforeEach(() => {
    // @ts-expect-error - global fetch mock
    global.fetch = vi.fn(() => Promise.resolve({ ok: true }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("submits form and shows success message", async () => {
    render(<ContactForm />);

    const user = userEvent.setup();

    const name = screen.getByPlaceholderText(/your name/i);
    const phone = screen.getByPlaceholderText(/your phone number/i);
    const message = screen.getByPlaceholderText(/roof replacement, deck build, remodel.../i);
    const button = screen.getByRole("button", { name: /request estimate/i });

    await user.type(name, "Test User");
    await user.type(phone, "555-1234");
    await user.type(message, "We want a new roof.");
    await user.click(button);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled();
    });

    // success message
    expect(screen.getByText(/thank you! we received your request/i)).toBeInTheDocument();
  });
});
