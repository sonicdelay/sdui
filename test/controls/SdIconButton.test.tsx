import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdIconButton } from "../../src";

describe("SdIconButton", () => {
  it("renders icon glyph and emits click with icon name", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SdIconButton
        value="plus"
        config={{ title: "Add" }}
        className="extra"
        onChange={onChange}
      />
    );

    const button = screen.getByTitle("Add");
    expect(button).toHaveClass("sd-icon-button", "sd-button--ghost", "extra");
    expect(button.querySelector("svg")).toBeInTheDocument();
    await user.click(button);
    expect(onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "plus" }
    });
  });
});
