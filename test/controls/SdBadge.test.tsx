import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdBadge } from "../../src";

describe("SdBadge", () => {
  it("renders value with the default neutral tone", () => {
    render(<SdBadge value={7} />);
    expect(screen.getByText("7")).toHaveClass("sd-badge", "sd-badge--neutral");
  });

  it("supports tone, children and className composition", () => {
    render(
      <SdBadge value="ignored" config={{ tone: "danger" }} className="pill">
        Offline
      </SdBadge>
    );
    expect(screen.getByText("Offline")).toHaveClass(
      "sd-badge--danger",
      "pill"
    );
  });
});
