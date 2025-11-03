import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { FileUpload } from "../src/components/FileUpload";

describe("<FileUpload />", () => {
  it("uploads file as expected in browser", async () => {
    render(<FileUpload />);
    const input = screen.getByTestId("file") as HTMLInputElement;
    const file = new File(["hello"], "avatar.png", { type: "image/png" });

    await userEvent.upload(input, file);
    expect(input.files?.[0].name).toBe("avatar.png");
    expect(screen.getByLabelText("filename")).toHaveTextContent("avatar.png");
  });
});
