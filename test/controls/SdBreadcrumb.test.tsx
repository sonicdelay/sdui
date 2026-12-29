import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdBreadcrumb } from "../../src";

describe("SdBreadcrumb", () => {
  it("renders items with separators and emits select", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const items = [
      { id: "a", label: "Home" },
      { id: "b", label: "Docs" }
    ];
    render(
      <SdBreadcrumb value={items} onChange={onChange} className="extra" data-testid="crumbs" />
    );

    expect(screen.getByTestId("crumbs")).toHaveClass("sd-breadcrumb", "extra");
    expect(screen.getAllByText("/")).toHaveLength(1);
    await user.click(screen.getByText("Docs"));
    expect(onChange).toHaveBeenCalledWith({
      type: "select",
      payload: { item: items[1] }
    });
  });

  it("forwards eventIn to onChange", () => {
    const onChange = vi.fn();
    render(<SdBreadcrumb eventIn={{ type: "noop" }} onChange={onChange} />);
    expect(onChange).toHaveBeenCalledWith({ type: "noop" });
  });
});
