import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { FocusForm } from "../src/components/FocusForm";

describe("<FocusForm />", () => {
  it("tab order i realny focus", async () => {
    render(<FocusForm />);

    const a = screen.getByTestId("a");
    const b = screen.getByTestId("b");
    const c = screen.getByTestId("c");

    a.focus();
    expect(a).toHaveFocus();

    await userEvent.tab(); // -> B
    expect(b).toHaveFocus();

    await userEvent.tab(); // -> C
    expect(c).toHaveFocus();

    await userEvent.tab({ shift: true }); // <- B
    expect(b).toHaveFocus();
  });
});
