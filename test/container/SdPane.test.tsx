import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SdPane } from "../../src";

describe("SdPane", () => {
  it("renders value, children and forwards className and DOM props", () => {
    const { container } = render(
      <SdPane value="Header" className="extra" data-testid="pane">
        <span>content</span>
      </SdPane>
    );
    expect(screen.getByTestId("pane")).toHaveClass("sd-pane", "extra");
    expect(screen.getByText("Header")).toBeInTheDocument();
    expect(screen.getByText("content")).toBeInTheDocument();
    expect(container.querySelector(".sd-pane")).toBeInTheDocument();
  });
});
