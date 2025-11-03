import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { BookingDate } from "../src/components/BookingDate";

describe("<BookingDate />", () => {
  it("native date + constraint validation", async () => {
    render(<BookingDate />);
    const input = screen.getByTestId("date") as HTMLInputElement;

    // wpisujemy datę wcześniejszą niż min
    await userEvent.type(input, "2025-01-10");
    input.blur(); // przeglądarka liczy validity przy blur/submit
    expect(input.validity.valid).toBe(false);

    // poprawna wartość
    input.value = "2025-02-10";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.blur();
    expect(input.validity.valid).toBe(true);
  });
});
