import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdWave } from "../../src";

describe("SdWave", () => {
  it("formats a keyed wave value and renders svg", () => {
    const { container } = render(
      <SdWave value={{ cos: -0.5 }} config={{ title: "Cosine", source: "cos" }} />
    );
    expect(screen.getByText("Cosine")).toBeInTheDocument();
    expect(screen.getByText("-0.5000")).toBeInTheDocument();
    expect(container.querySelector(".sd-wave__svg circle")).toBeInTheDocument();
  });
});
