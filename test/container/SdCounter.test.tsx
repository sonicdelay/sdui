import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdCounter } from "../../src";

describe("SdCounter", () => {
  it("increments and decrements with step and emits outbound events", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SdCounter value={2} config={{ step: 2 }} onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: "Increment" }));
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledWith({
      type: "increment",
      payload: { value: 4 }
    });

    await user.click(screen.getByRole("button", { name: "Decrement" }));
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledWith({
      type: "decrement",
      payload: { value: 2 }
    });
  });

  it("clamps to min and max", async () => {
    const user = userEvent.setup();
    render(<SdCounter value={0} config={{ min: 0, max: 1 }} />);

    await user.click(screen.getByRole("button", { name: "Decrement" }));
    expect(screen.getByText("0")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Increment" }));
    await user.click(screen.getByRole("button", { name: "Increment" }));
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("responds to increment, decrement and reset eventIn once per identity", () => {
    const onChange = vi.fn();
    const config = { step: 3 };
    const decrementEvent = { type: "decrement" };
    const resetEvent = { type: "reset" };
    const { rerender } = render(
      <SdCounter
        value={5}
        config={config}
        eventIn={decrementEvent}
        onChange={onChange}
      />
    );
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(
      <SdCounter
        value={5}
        config={config}
        eventIn={decrementEvent}
        onChange={onChange}
      />
    );
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(
      <SdCounter
        value={5}
        config={config}
        eventIn={resetEvent}
        onChange={onChange}
      />
    );
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("syncs its displayed value when the value prop changes", () => {
    const { rerender } = render(<SdCounter value={1} />);
    expect(screen.getByText("1")).toBeInTheDocument();

    rerender(<SdCounter value={9} />);
    expect(screen.getByText("9")).toBeInTheDocument();
  });
});
