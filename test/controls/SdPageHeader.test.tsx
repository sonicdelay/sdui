import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdPageHeader } from "../../src";

describe("SdPageHeader", () => {
  it("renders title, subtitle and children", () => {
    const { container } = render(
      <SdPageHeader value="Overview" config={{ subtitle: "Details" }} className="extra">
        <span>actions</span>
      </SdPageHeader>
    );
    expect(screen.getByRole("heading", { name: "Overview" })).toBeInTheDocument();
    expect(screen.getByText("Details")).toBeInTheDocument();
    expect(screen.getByText("actions")).toBeInTheDocument();
    expect(container.querySelector(".sd-page-header")).toHaveClass("extra");
  });
});
