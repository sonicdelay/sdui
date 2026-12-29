import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdButton } from "../../src";

describe("SdButton", () => {
  it("renders value as label with default config", () => {
    render(<SdButton value="Save" />);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("sd-button", "sd-button--primary");
  });

  it("extends className, forwards DOM props, and composes onClick before emitting", async () => {
    const user = userEvent.setup();
    const order: string[] = [];
    const onChange = vi.fn();
    render(
      <SdButton
        value="Delete"
        className="extra"
        config={{ variant: "danger", disabled: false }}
        onClick={() => order.push("dom")}
        onChange={(event) => {
          order.push("sd");
          onChange(event);
        }}
      />
    );

    const button = screen.getByRole("button", { name: "Delete" });
    expect(button).toHaveClass("sd-button--danger", "extra");
    await user.click(button);

    expect(order).toEqual(["dom", "sd"]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "Delete" }
    });
  });

  it("supports children, icon, disabled, and custom button type", () => {
    render(
      <SdButton
        value="unused"
        config={{ type: "submit", disabled: true, icon: "+", variant: "ghost" }}
      >
        Add item
      </SdButton>
    );
    const button = screen.getByRole("button", { name: /Add item/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveClass("sd-button--ghost");
    expect(screen.getByText("+")).toHaveAttribute("aria-hidden", "true");
  });

  it("reacts once to each distinct eventIn", () => {
    const onChange = vi.fn();
    const eventIn = { type: "focus" };
    const { rerender } = render(
      <SdButton value="Go" eventIn={eventIn} onChange={onChange} />
    );
    rerender(<SdButton value="Go" eventIn={eventIn} onChange={onChange} />);

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(eventIn);
  });
});
