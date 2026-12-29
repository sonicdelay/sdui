import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useSdEventIn } from "../src/components/use-sd-event";
import type { SdComponentEvent } from "../src/models/sd-component-event";

const Probe = ({
  eventIn,
  onChange,
  handler
}: {
  eventIn?: SdComponentEvent;
  onChange?: (event: SdComponentEvent) => void;
  handler?: (event: SdComponentEvent) => void;
}) => {
  useSdEventIn(eventIn, onChange, handler);
  return null;
};

describe("useSdEventIn", () => {
  it("handles each distinct eventIn identity exactly once and forwards it", () => {
    const event: SdComponentEvent = { type: "reload" };
    const handler = vi.fn();
    const onChange = vi.fn();
    const { rerender } = render(
      <Probe eventIn={event} onChange={onChange} handler={handler} />
    );

    rerender(<Probe eventIn={event} onChange={onChange} handler={handler} />);
    rerender(<Probe eventIn={event} onChange={onChange} handler={handler} />);

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith(event);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(event);
  });

  it("handles a new eventIn object with the same type", () => {
    const handler = vi.fn();
    const onChange = vi.fn();
    const { rerender } = render(
      <Probe eventIn={{ type: "reload" }} onChange={onChange} handler={handler} />
    );

    rerender(
      <Probe eventIn={{ type: "reload" }} onChange={onChange} handler={handler} />
    );

    expect(handler).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("ignores an undefined eventIn", () => {
    const handler = vi.fn();
    const onChange = vi.fn();
    render(<Probe onChange={onChange} handler={handler} />);

    expect(handler).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("uses the latest handler without re-firing for the same event", () => {
    const event: SdComponentEvent = { type: "ping" };
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<Probe eventIn={event} handler={first} />);

    rerender(<Probe eventIn={event} handler={second} />);

    expect(first).toHaveBeenCalledTimes(1);
    expect(second).not.toHaveBeenCalled();
  });
});
