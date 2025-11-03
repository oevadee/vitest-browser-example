import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ResponsiveBox } from "../src/components/ResponsiveBox";

function raf() {
  return new Promise((r) => requestAnimationFrame(r));
}

describe("<ResponsiveBox />", () => {
  it("destinguish mobile/desktop by ResizeObserver", async () => {
    render(<ResponsiveBox />);
    const mode = screen.getByLabelText("mode");
    const box = screen.getByTestId("box") as HTMLDivElement;

    // start: 300px -> mobile
    await raf();
    expect(mode).toHaveTextContent("mobile");

    // rozszerzamy pudło (RO powinien zareagować)
    box.style.width = "600px";
    await raf();
    await raf();
    expect(mode).toHaveTextContent("desktop");
  });
});
