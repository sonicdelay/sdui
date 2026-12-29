import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SdDummy } from "../../src";

describe("SdDummy", () => {
  it("formats string, object and array values", () => {
    const { rerender } = render(<SdDummy value="hello" />);
    expect(screen.getByText("hello")).toBeInTheDocument();

    rerender(<SdDummy value={{ ok: true }} />);
    expect(screen.getByText('{"ok":true}')).toBeInTheDocument();

    rerender(<SdDummy value={["a", "b"]} />);
    expect(screen.getByText("a, b")).toBeInTheDocument();
  });

  it("uses the default value and title", () => {
    render(<SdDummy />);
    expect(screen.getByRole("heading", { name: "Dummy" })).toBeInTheDocument();
    expect(screen.getByText("default value")).toBeInTheDocument();
  });

  it("runs config actions for eventIn and still forwards the event", async () => {
    const user = userEvent.setup();
    const action = vi.fn();
    const onChange = vi.fn();
    const eventIn = { type: "refresh", payload: { source: "test" } };
    render(
      <SdDummy
        value="data"
        config={{ title: "Demo", actions: { refresh: action } }}
        eventIn={eventIn}
        onChange={onChange}
      />
    );

    expect(action).toHaveBeenCalledWith(eventIn);
    expect(onChange).toHaveBeenCalledWith(eventIn);

    await user.click(screen.getByText("data"));
    expect(onChange).toHaveBeenCalledWith({
      type: "click",
      payload: { value: "data" }
    });
  });
});
