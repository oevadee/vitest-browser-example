import { render, screen } from "@testing-library/react";
import { expect, describe, it } from "vitest";
import { ThemeProbe } from "../src/components/ThemeProbe";

describe("<ThemeProbe />", () => {
  it("detects theme preference (matchMedia)", async () => {
    render(<ThemeProbe />);
    expect(screen.getByLabelText("theme").textContent).toMatch(/dark|light/);
  });
});
