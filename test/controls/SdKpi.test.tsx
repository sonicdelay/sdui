import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdKpi } from "../../src";

describe("SdKpi", () => {
  it("renders label, value and children", () => {
    const { container } = render(
      <SdKpi value={42} config={{ label: "Count" }} className="extra">
        <span>delta</span>
      </SdKpi>
    );
    expect(screen.getByText("Count")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
    expect(screen.getByText("delta")).toBeInTheDocument();
    expect(container.querySelector(".sd-kpi")).toHaveClass("extra");
  });
});
