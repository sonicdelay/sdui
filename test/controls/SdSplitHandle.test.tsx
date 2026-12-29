import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SD_SPLIT_HANDLE_WIDTH, SdSplitHandle } from "../../src";

describe("SdSplitHandle", () => {
  it("emits keyboard resize and double-click reset", () => {
    const onChange = vi.fn();
    const onReset = vi.fn();
    const { container } = render(
      <SdSplitHandle
        config={{ label: "Split", sign: -1, onReset }}
        onChange={onChange}
        className="extra"
      />
    );

    const separator = screen.getByRole("separator", { name: "Split" });
    expect(separator).toHaveClass("sd-split-handle--vertical", "extra");
    expect(separator.getAttribute("style")).toContain(
      `width: ${SD_SPLIT_HANDLE_WIDTH}px`
    );
    fireEvent.keyDown(separator, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith({
      type: "resize",
      payload: { value: -16, sign: -1 }
    });
    fireEvent.doubleClick(separator);
    expect(onReset).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith({ type: "reset", payload: {} });
    expect(container.querySelector("[role='separator']")).toBeInTheDocument();
  });
});
