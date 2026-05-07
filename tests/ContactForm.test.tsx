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
  await user.type(screen.getByPlaceholderText("Name"), validValues.name);
  await user.type(screen.getByPlaceholderText("Email"), validValues.email);
  await user.type(screen.getByPlaceholderText("Phone"), validValues.phone);
  await user.type(screen.getByPlaceholderText("Tell us about the project. What's your goal?"), validValues.message);
};

describe("ContactForm", () => {
  it("renders the heading, phone number, and all form fields", () => {
    render(<ContactForm />);
    expect(screen.getByText(/Request an Estimate/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Tell us about the project. What's your goal?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit request/i })).toBeInTheDocument();
  });

  it("submits valid data and shows a success message", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({ json: async () => ({ success: true }) }) as typeof globalThis.fetch;
    vi.stubGlobal("fetch", fetchMock);

    const user = userEvent.setup();
    render(<ContactForm />);

    await fillForm(user);
  await user.click(screen.getByRole("button", { name: /submit request/i }));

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
  await user.click(screen.getByRole("button", { name: /submit request/i }));

    await screen.findByText(/Transmission Error. Please call the direct line./i);
  });
});
