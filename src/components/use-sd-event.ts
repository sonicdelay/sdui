import { useEffect, useRef } from "react";
import type { SdComponentEvent } from "../models/sd-component-event";

type SdEventHandler<TEvent extends SdComponentEvent> = (event: TEvent) => void;

export function useSdEventIn<TEvent extends SdComponentEvent = SdComponentEvent>(
  eventIn: TEvent | undefined,
  onChange: ((event: TEvent) => void) | undefined,
  handler?: SdEventHandler<TEvent>
): void {
  const lastEvent = useRef<TEvent | undefined>(undefined);
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!eventIn || lastEvent.current === eventIn) return;
    lastEvent.current = eventIn;
    handlerRef.current?.(eventIn);
    onChange?.(eventIn);
  }, [eventIn, onChange]);
}
