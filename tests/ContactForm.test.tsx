import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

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
  await user.type(screen.getByPlaceholderText("Describe your project layout, timeline, and goals..."), validValues.message);
};

describe("ContactForm", () => {
  it("renders the heading, phone number, and all form fields", () => {
    render(<ContactForm />);
    expect(screen.getByText(/Project Intake/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Full Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email Address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Describe your project layout, timeline, and goals...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit project scope/i })).toBeInTheDocument();
  });

  it("submits valid data and shows a success message", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({ json: async () => ({ success: true }) }) as typeof globalThis.fetch;
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<ContactForm />);

    await fillForm(user);
  await user.click(screen.getByRole("button", { name: /submit project scope/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const call = (fetchMock as any).mock.calls[0];
    const [, options] = call;
    expect(options).toMatchObject({ method: "POST", headers: { "Content-Type": "application/json" } });
    const parsed = JSON.parse(options.body);
    expect(parsed).toMatchObject({ name: validValues.name, email: validValues.email, phone: validValues.phone, message: validValues.message });

    await screen.findByText(/Scope Received. We will contact you shortly./i);
  });

  it("shows an error message when the request fails", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({ json: async () => ({ success: false }) }) as typeof globalThis.fetch;
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<ContactForm />);

    await fillForm(user);
  await user.click(screen.getByRole("button", { name: /submit project scope/i }));

    await screen.findByText(/Transmission Error. Please call the direct line./i);
  });
});
