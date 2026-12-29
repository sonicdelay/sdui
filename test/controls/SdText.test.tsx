import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdText } from "../../src";

describe("SdText", () => {
  it("renders value in a paragraph by default", () => {
    render(<SdText value="Hello" />);
    const text = screen.getByText("Hello");
    expect(text.tagName).toBe("P");
    expect(text).toHaveClass("sd-text", "sd-text--default");
  });

  it("respects tag, tone, children and className", () => {
    render(
      <SdText
        value="Ignored"
        config={{ tag: "h2", tone: "warning" }}
        className="heading"
      >
        Title
      </SdText>
    );
    const heading = screen.getByRole("heading", { level: 2, name: "Title" });
    expect(heading).toHaveClass("sd-text--warning", "heading");
  });

  it("composes onClick and emits a click event", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onClick = vi.fn();
    render(
      <SdText value="Notice" config={{ tag: "span" }} onClick={onClick} onChange={onChange} />
    );

    await user.click(screen.getByText("Notice"));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "Notice" }
    });
  });
});
