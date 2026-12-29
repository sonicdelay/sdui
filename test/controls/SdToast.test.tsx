import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdToast } from "../../src";

describe("SdToast", () => {
  it("renders message and emits dismiss", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onDismiss = vi.fn();
    render(
      <SdToast
        value={{ id: "n1", message: "Saved", type: "success" }}
        config={{ onDismiss }}
        className="extra"
        onChange={onChange}
      />
    );

    const toast = screen.getByText("Saved");
    expect(toast).toHaveClass("sd-toast", "sd-toast--success", "extra");
    await user.click(toast);
    expect(onDismiss).toHaveBeenCalledWith("n1");
    expect(onChange).toHaveBeenCalledWith({
      type: "dismiss",
      payload: { id: "n1" }
    });
  });
});
