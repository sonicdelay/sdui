import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdWaveValue } from "../../src";

describe("SdWaveValue", () => {
  it("renders formatted value for the configured source", () => {
    render(
      <SdWaveValue
        value={{ triangle: 0.75 }}
        config={{ title: "Triangle", source: "triangle" }}
      />
    );
    expect(screen.getByText("Triangle")).toBeInTheDocument();
    expect(screen.getByText("0.7500")).toBeInTheDocument();
  });
});
