import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdButton, SdCard } from "../../src";

describe("SdCard", () => {
  it("renders title, children and padded class", () => {
    render(
      <SdCard config={{ title: "Panel" }} className="panel">
        <span>Body</span>
      </SdCard>
    );
    expect(screen.getByRole("heading", { name: "Panel" })).toHaveClass(
      "sd-card__title"
    );
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.getByText("Body").closest(".sd-card")).toHaveClass(
      "sd-card--padded",
      "panel"
    );
  });

  it("captures nested child events when configured", async () => {
    const user = userEvent.setup();
    const childOnChange = vi.fn();
    const cardOnChange = vi.fn();
    render(
      <SdCard config={{ captureChildEvents: true }} onChange={cardOnChange}>
        <SdButton value="Action" onChange={childOnChange} />
      </SdCard>
    );

    await user.click(screen.getByRole("button", { name: "Action" }));

    expect(childOnChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "Action" }
    });
    expect(cardOnChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "Action" }
    });
  });

  it("does not capture child events by default", async () => {
    const user = userEvent.setup();
    const childOnChange = vi.fn();
    const cardOnChange = vi.fn();
    render(
      <SdCard onChange={cardOnChange}>
        <SdButton value="Action" onChange={childOnChange} />
      </SdCard>
    );

    await user.click(screen.getByRole("button", { name: "Action" }));

    expect(childOnChange).toHaveBeenCalledTimes(1);
    expect(cardOnChange).not.toHaveBeenCalled();
  });

  it("forwards eventIn once per identity", () => {
    const onChange = vi.fn();
    const eventIn = { type: "highlight" };
    const { rerender } = render(<SdCard eventIn={eventIn} onChange={onChange} />);
    rerender(<SdCard eventIn={eventIn} onChange={onChange} />);

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(eventIn);
  });
});
