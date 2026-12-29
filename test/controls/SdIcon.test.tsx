import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SdIcon } from "../../src";

describe("SdIcon", () => {
  it("renders the glyph for value and sizes it via config", () => {
    const { container } = render(
      <SdIcon value="sun" config={{ size: 24 }} className="extra" />
    );
    const icon = container.querySelector(".sd-icon");
    expect(icon).toHaveClass("sd-icon", "extra");
    expect(icon).toHaveStyle({ width: "24px", height: "24px" });
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("forwards eventIn to onChange and renders nothing without value", () => {
    const onChange = vi.fn();
    const eventIn = { type: "ping" };
    const { container, rerender } = render(
      <SdIcon value="moon" eventIn={eventIn} onChange={onChange} />
    );
    expect(onChange).toHaveBeenCalledWith(eventIn);
    rerender(<SdIcon />);
    expect(container.querySelector(".sd-icon")).toBeNull();
  });
});
