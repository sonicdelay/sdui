import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdCheckbox } from "../../src";

describe("SdCheckbox", () => {
  it("renders checked state and emits boolean change", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SdCheckbox
        value={false}
        config={{ label: "Enabled", disabled: false }}
        className="extra"
        onChange={onChange}
      />
    );

    expect(screen.getByText("Enabled")).toBeInTheDocument();
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(onChange).toHaveBeenCalledWith({
      type: "change",
      payload: { value: true }
    });
  });

  it("disables input and marks root when disabled", () => {
    const { container } = render(
      <SdCheckbox value config={{ disabled: true }} className="extra" />
    );
    expect(screen.getByRole("checkbox")).toBeDisabled();
    expect(container.querySelector("label.sd-checkbox--disabled.extra")).toBeInTheDocument();
  });
});
