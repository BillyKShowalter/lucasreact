import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { BUSINESS } from "@/lib/constants";
import { ContactForm } from "@/components/ContactForm";

const validValues = {
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "1234567",
  message: "Looking for a new deck and outdoor kitchen",
};

const fillForm = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByPlaceholderText("Full Name"), validValues.name);
  await user.type(screen.getByPlaceholderText("Email Address"), validValues.email);
  await user.type(screen.getByPlaceholderText("Phone Number"), validValues.phone);
  await user.type(screen.getByPlaceholderText("Project details"), validValues.message);
};

describe("ContactForm", () => {
  it("renders the heading, phone number, and all form fields", () => {
    render(<ContactForm />);

    expect(screen.getByText(/Tell us about your project/i)).toBeInTheDocument();
    expect(screen.getByText(BUSINESS.phone)).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Full Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email Address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Project details")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /request estimate/i })).toBeInTheDocument();
  });

  it("submits valid data and shows a success message", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 200 })) as typeof globalThis.fetch;
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<ContactForm />);

    await fillForm(user);
    await user.click(screen.getByRole("button", { name: /request estimate/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    const [, options] = fetchMock.mock.calls[0];
    expect(options).toMatchObject({
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    expect(JSON.parse(options.body)).toEqual(validValues);

    await screen.findByText(/Thank you! We received your request/i);
  });

  it("shows an error message when the request fails", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 500 })) as typeof globalThis.fetch;
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<ContactForm />);

    await fillForm(user);
    await user.click(screen.getByRole("button", { name: /request estimate/i }));

    await screen.findByText(/Something went wrong/i);
  });
});
