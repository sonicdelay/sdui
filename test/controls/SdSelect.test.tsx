import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdSelect } from "../../src";

describe("SdSelect", () => {
  it("renders options and emits selected value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(
      <SdSelect
        value="a"
        config={{
          label: "Choice",
          options: [
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" }
          ]
        }}
        onChange={onChange}
        className="extra"
      />
    );

    expect(container.querySelector(".sd-select-wrapper")).toHaveClass("extra");
    await user.selectOptions(screen.getByRole("combobox", { name: "Choice" }), "b");
    expect(onChange).toHaveBeenCalledWith({
      type: "change",
      payload: { value: "b" }
    });
  });
});
