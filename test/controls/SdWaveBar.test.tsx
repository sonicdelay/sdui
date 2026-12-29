import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdWaveBar } from "../../src";

describe("SdWaveBar", () => {
  it("computes fill width from the wave value", () => {
    const { container } = render(
      <SdWaveBar value={{ sin: 0 }} config={{ title: "Level", source: "sin" }} />
    );
    expect(screen.getByText("Level")).toBeInTheDocument();
    expect(container.querySelector(".sd-wavebar__fill")).toHaveAttribute(
      "style",
      expect.stringContaining("width: 50%")
    );
  });
});
