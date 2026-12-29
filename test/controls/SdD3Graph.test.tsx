import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdD3Graph } from "../../src";

describe("SdD3Graph", () => {
  it("renders points, labels and emits click", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const value = { points: [{ x: 1, y: 2 }, { x: 3, y: 4 }] };
    const { container } = render(
      <SdD3Graph
        value={value}
        config={{ title: "Plot", xLabel: "X", yLabel: "Y", width: 300, height: 200 }}
        className="extra"
        onChange={onChange}
      />
    );

    expect(screen.getByText("Plot")).toBeInTheDocument();
    expect(container.querySelectorAll(".d3graph-point")).toHaveLength(2);
    expect(container.querySelector(".sd-d3-graph")).toHaveClass("extra");
    await user.click(screen.getByRole("img", { name: "Plot" }));
    expect(onChange).toHaveBeenCalledWith({ type: "click", payload: { value } });
  });
});
