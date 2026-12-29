import { useCallback, useEffect, useRef, useState } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type {
  SdDirectoryConfig,
  SdDirectoryItem,
  SdDirectoryStatus
} from "../../models/sd-directory";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";
import SdBadge from "../controls/SdBadge";
import SdButton from "../controls/SdButton";
import SdCard from "../controls/SdCard";
import SdText from "../controls/SdText";

interface SdDirectoryProps
  extends SdComponentProps<SdDirectoryItem[], SdDirectoryConfig> {
}

const DEFAULT_CONFIG: SdDirectoryConfig = {
  title: "Directory",
  emptyMessage: "No entries available"
};

const SdDirectory = (props: SdDirectoryProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  const service = settings.service;
  const initialItems = Array.isArray(value) ? value : [];
  const [items, setItems] = useState<SdDirectoryItem[]>(initialItems);
  const [status, setStatus] = useState<SdDirectoryStatus>(
    initialItems.length > 0 ? "ready" : "idle"
  );
  const [error, setError] = useState<string | undefined>(undefined);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const requestRef = useRef(0);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (Array.isArray(value)) {
      setItems(value);
      setStatus("ready");
    }
  }, [value]);

  const load = useCallback(async () => {
    if (!service) return;
    const requestId = ++requestRef.current;
    setStatus("loading");
    setError(undefined);
    try {
      const loaded = await service.load();
      if (requestRef.current !== requestId) return;
      setItems(loaded);
      setStatus("ready");
      onChangeRef.current?.({ type: "loaded", payload: { value: loaded } });
    } catch (cause) {
      if (requestRef.current !== requestId) return;
      const message = cause instanceof Error ? cause.message : String(cause);
      setError(message);
      setStatus("error");
      onChangeRef.current?.({ type: "error", payload: { message } });
    }
  }, [service]);

  useEffect(() => {
    void load();
    return () => {
      requestRef.current++;
    };
  }, [load]);

  useSdEventIn(eventIn, onChange, (event) => {
    if (event.type === "reload") void load();
    if (event.type === "select") {
      const payload = event.payload;
      const id =
        typeof payload === "string"
          ? payload
          : typeof payload === "object" && payload !== null && "id" in payload
            ? String((payload as { id?: unknown }).id ?? "")
            : "";
      if (id) setSelectedId(id);
    }
  });

  const select = (item: SdDirectoryItem) => {
    setSelectedId(item.id);
    onChange?.({ type: "select", payload: { value: item } });
  };

  return (
    <SdCard
      {...rest}
      className={sdClass("sd-directory", className)}
      config={{ title: settings.title }}
    >
      <div className="sd-directory__toolbar">
        <SdBadge
          value={status}
          config={{
            tone:
              status === "error"
                ? "danger"
                : status === "loading"
                  ? "warning"
                  : "success"
          }}
        />
        {service && (
          <SdButton
            value="Reload"
            aria-label="Reload entries"
            config={{ variant: "secondary" }}
            onClick={() => void load()}
          />
        )}
      </div>
      {status === "loading" && (
        <SdText value="Loading…" config={{ tone: "muted" }} />
      )}
      {status === "error" && (
        <SdText value={error ?? "Failed to load"} config={{ tone: "danger" }} />
      )}
      {status === "ready" && items.length === 0 && (
        <SdText value={settings.emptyMessage} config={{ tone: "muted" }} />
      )}
      {items.length > 0 && (
        <ul className="sd-directory__list">
          {items.map((item) => (
            <li key={item.id} className="sd-directory__item">
              <SdButton
                value={item.title}
                config={{
                  variant: item.id === selectedId ? "primary" : "ghost"
                }}
                aria-pressed={item.id === selectedId}
                onClick={() => select(item)}
              />
              {item.subtitle && (
                <SdText value={item.subtitle} config={{ tone: "muted" }} />
              )}
            </li>
          ))}
        </ul>
      )}
      {children}
    </SdCard>
  );
};

export default SdDirectory;
