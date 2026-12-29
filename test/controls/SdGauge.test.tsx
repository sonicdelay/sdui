import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdGauge } from "../../src";

describe("SdGauge", () => {
  it("renders clamped percentage for a keyed source value", () => {
    const { container } = render(
      <SdGauge
        value={{ sin: 0.5 }}
        config={{ title: "Signal", source: "sin", min: -1, max: 1 }}
        className="extra"
      />
    );
    expect(screen.getByText("Signal")).toBeInTheDocument();
    expect(screen.getByText("75%")).toBeInTheDocument();
    expect(container.querySelector(".sd-gauge")).toHaveClass("extra");
  });

  it("clamps values outside the configured domain", () => {
    render(<SdGauge value={5} config={{ min: 0, max: 10 }} />);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });
});
