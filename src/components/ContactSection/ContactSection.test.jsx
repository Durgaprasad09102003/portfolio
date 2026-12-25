import { fireEvent, render, screen } from "@testing-library/react";
import emailjs from "emailjs-com";
import ContactSection from "./ContactSection";

jest.mock("emailjs-com", () => ({ send: jest.fn() }));

test("keeps the draft after a Gmail failure and clears it after a successful retry", async () => {
  emailjs.send.mockRejectedValueOnce({ status: 412 }).mockResolvedValueOnce({});
  render(<ContactSection />);
  const message = "Hello & welcome + thanks";
  for (const [field, value] of Object.entries({
    Name: "Sam",
    Email: "sam@example.com",
    Message: message,
  })) {
    fireEvent.change(screen.getByPlaceholderText(field), { target: { value } });
  }
  const send = screen.getByRole("button", { name: "Send Message" });
  fireEvent.click(send);
  expect(await screen.findByRole("alert")).toHaveTextContent("not sent");
  expect(screen.getByPlaceholderText("Message")).toHaveValue(message);
  const link = screen.getByRole("link", { name: /Open draft/ });
  expect(new URL(link.href).searchParams.get("body")).toBe(
    message + "\n\nSam\nsam@example.com",
  );
  fireEvent.click(send);
  expect(await screen.findByRole("status")).toHaveTextContent("successfully");
  expect(screen.getByPlaceholderText("Message")).toHaveValue("");
});
