import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("shows the main sections", () => {
  render(<App />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Hi, I'm Ismael");
  ["Projects", "Experience", "Get in touch"].forEach((name) => {
    expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
  });
});

test("links to the CV as a download", () => {
  render(<App />);

  const link = screen.getByRole("link", { name: "Download CV" });
  expect(link).toHaveAttribute("href", expect.stringMatching(/\.pdf$/));
  expect(link).toHaveAttribute("download");
});

test("scrolls back to the top", () => {
  window.scrollTo = jest.fn();
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "Back to top" }));
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
});
