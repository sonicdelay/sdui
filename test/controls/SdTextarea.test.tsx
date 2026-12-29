import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdTextarea } from "../../src";

describe("SdTextarea", () => {
  it("renders label and emits text changes", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(
      <SdTextarea
        value=""
        config={{ label: "Notes", rows: 4 }}
        onChange={onChange}
        className="extra"
      />
    );

    expect(container.querySelector(".sd-textarea-wrapper")).toHaveClass("extra");
    const field = screen.getByRole("textbox", { name: "Notes" });
    expect(field).toHaveAttribute("rows", "4");
    await user.type(field, "a");
    expect(onChange).toHaveBeenCalledWith({
      type: "change",
      payload: { value: "a" }
    });
  });
});
