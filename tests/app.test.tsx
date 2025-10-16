import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";
import { expect, describe, it } from "vitest";

describe("<App />", () => {
  it("increments the counter (jsdom)", async () => {
    render(<App />);
    await userEvent.click(screen.getByTestId("button"));
    expect(screen.getByText(/count is 1/i)).toBeInTheDocument();
  });

  it("typing focuses input (jsdom)", async () => {
    render(<App />);
    const input = screen.getByTestId("customInput");
    await userEvent.type(input, "Alicante");
    expect(input).toHaveValue("Alicante");
  });
});
