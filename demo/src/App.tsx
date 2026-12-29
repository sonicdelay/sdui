import { useEffect, useMemo, useState } from "react";
import {
  SdApplication,
  SdBadge,
  SdBreadcrumb,
  SdButton,
  SdCard,
  SdCheckbox,
  SdCounter,
  SdD3Graph,
  SdDirectory,
  SdDummy,
  SdGauge,
  SdIcon,
  SdIconButton,
  SdInput,
  SdKpi,
  SdPageHeader,
  SdPane,
  SdSelect,
  SdSplitHandle,
  SdText,
  SdTextarea,
  SdToast,
  SdTree,
  SdWave,
  SdWaveBar,
  SdWaveValue,
  type SdComponentEvent,
  type SdWaveSource
} from "@sonicdelay/sdui";
import { createMockService } from "./mock-service";

type Theme = "light" | "dark";

const SOURCES: Array<{ value: SdWaveSource; label: string }> = [
  { value: "sin", label: "Sine" },
  { value: "cos", label: "Cosine" },
  { value: "triangle", label: "Triangle" },
  { value: "square", label: "Square" }
];

export const App = () => {
  const [theme, setTheme] = useState<Theme>("light");
  const [events, setEvents] = useState<SdComponentEvent[]>([]);
  const [counterEventIn, setCounterEventIn] = useState<SdComponentEvent>();
  const [directoryEventIn, setDirectoryEventIn] = useState<SdComponentEvent>();
  const [dummyEventIn, setDummyEventIn] = useState<SdComponentEvent>();
  const [treeEventIn, setTreeEventIn] = useState<SdComponentEvent>();
  const [checked, setChecked] = useState(false);
  const [selectValue, setSelectValue] = useState<SdWaveSource>("sin");
  const [textareaValue, setTextareaValue] = useState("");
  const [toast, setToast] = useState<{ id: string; message: string; type: "info" | "success" | "error" | "warning" }>();
  const [source, setSource] = useState<SdWaveSource>("sin");
  const [waveValue, setWaveValue] = useState(0.5);
  const [splitWidth, setSplitWidth] = useState(224);
  const [treeValue] = useState([
    {
      id: "src",
      title: "src",
      children: [
        { id: "index", title: "index.ts" },
        { id: "components", title: "components" }
      ]
    },
    { id: "readme", title: "README.md" }
  ]);
  const service = useMemo(() => createMockService(), []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const wave = useMemo(
    () => ({ [source]: waveValue }) as Partial<Record<SdWaveSource, number>>,
    [source, waveValue]
  );

  const payloadValue = (event: SdComponentEvent): unknown =>
    event.payload &&
    typeof event.payload === "object" &&
    "value" in event.payload
      ? (event.payload as { value: unknown }).value
      : undefined;

  const log = (event: SdComponentEvent) =>
    setEvents((current) => [
      ...current.slice(-19),
      { ...event, at: new Date().toISOString() }
    ]);

  return (
    <div className="demo">
      <header className="demo__header flex flex-wrap items-start justify-between gap-4">
        <div>
          <SdText
            value="@sonicdelay/sdui"
            config={{ tag: "h1" }}
            className="demo__title"
          />
          <SdText
            value="React 19 components following the SdComponentProps contract, split into controls and container components."
            config={{ tone: "muted" }}
          />
        </div>
        <div className="flex items-center gap-2">
          <SdButton
            config={{ variant: "secondary" }}
            aria-label="Toggle dark mode"
            data-testid="theme-toggle"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            <SdIcon
              value={theme === "dark" ? "sun" : "moon"}
              config={{ size: 16 }}
            />
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </SdButton>
        </div>
      </header>

      <div className="demo__grid">
        <SdCard
          config={{ title: "SdButton (controls)" }}
          className="demo-panel"
          data-testid="panel-SdButton"
        >
          <div className="demo__row">
            <SdButton value="Primary" onChange={log} />
            <SdButton value="Secondary" config={{ variant: "secondary" }} onChange={log} />
            <SdButton value="Ghost" config={{ variant: "ghost" }} onChange={log} />
            <SdButton value="Danger" config={{ variant: "danger" }} onChange={log} />
            <SdButton value="Disabled" config={{ disabled: true }} onChange={log} />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "SdText (controls)" }}
          className="demo-panel"
          data-testid="panel-SdText"
        >
          <SdText value="Default paragraph" onChange={log} />
          <SdText value="Muted text" config={{ tone: "muted" }} onChange={log} />
          <SdText value="Success text" config={{ tone: "success" }} onChange={log} />
          <SdText value="Warning text" config={{ tone: "warning" }} onChange={log} />
          <SdText value="Danger text" config={{ tone: "danger" }} onChange={log} />
          <SdText value="Subheading" config={{ tag: "h3" }} onChange={log} />
        </SdCard>

        <SdCard
          config={{ title: "SdBadge (controls)" }}
          className="demo-panel"
          data-testid="panel-SdBadge"
        >
          <div className="demo__row">
            <SdBadge value="Neutral" onChange={log} />
            <SdBadge value="Success" config={{ tone: "success" }} onChange={log} />
            <SdBadge value="Warning" config={{ tone: "warning" }} onChange={log} />
            <SdBadge value="Danger" config={{ tone: "danger" }} onChange={log} />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "SdCard (controls, child event capture)", captureChildEvents: true }}
          onChange={log}
          className="demo-panel"
          data-testid="panel-SdCard"
        >
          <SdText value="Child button events are captured by the card when enabled." config={{ tone: "muted" }} />
          <SdButton
            value="Captured action"
            config={{ variant: "secondary" }}
            onChange={() => undefined}
          />
        </SdCard>

        <SdCard
          config={{ title: "SdInput (controls)" }}
          className="demo-panel"
          data-testid="panel-SdInput"
        >
          <SdInput
            value=""
            config={{
              label: "Search",
              placeholder: "Type and press Enter",
              name: "search"
            }}
            onChange={log}
          />
          <SdInput
            value="invalid@example"
            config={{ label: "Invalid", invalid: true, type: "email", name: "invalid" }}
            onChange={log}
          />
        </SdCard>

        <SdCard
          config={{ title: "SdDummy (controls reference)" }}
          className="demo-panel"
          data-testid="panel-SdDummy"
        >
          <SdDummy
            value={{ status: "ready", count: 3 }}
            config={{
              title: "Message",
              actions: { ping: (event) => log({ type: "dummy-action", payload: event }) }
            }}
            eventIn={dummyEventIn}
            onChange={log}
          />
          <div className="demo__row">
            <SdButton
              value="Send ping"
              config={{ variant: "secondary" }}
              onClick={() => setDummyEventIn({ type: "ping" })}
            />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "SdCounter (container / smart)" }}
          className="demo-panel"
          data-testid="panel-SdCounter"
        >
          <SdCounter
            value={0}
            config={{ step: 2, min: 0, max: 10, label: "Even counter" }}
            eventIn={counterEventIn}
            onChange={log}
          />
          <div className="demo__row">
            <SdButton
              value="Command +"
              config={{ variant: "secondary" }}
              onClick={() => setCounterEventIn({ type: "increment" })}
            />
            <SdButton
              value="Command -"
              config={{ variant: "secondary" }}
              onClick={() => setCounterEventIn({ type: "decrement" })}
            />
            <SdButton
              value="Command reset"
              config={{ variant: "ghost" }}
              onClick={() => setCounterEventIn({ type: "reset" })}
            />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "SdDirectory (container / service)" }}
          className="demo-panel"
          data-testid="panel-SdDirectory"
        >
          <SdDirectory
            config={{ title: "Entries", service, emptyMessage: "No entries" }}
            eventIn={directoryEventIn}
            onChange={log}
          />
          <div className="demo__row">
            <SdButton
              value="Command reload"
              config={{ variant: "secondary" }}
              onClick={() => setDirectoryEventIn({ type: "reload" })}
            />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "SdPane (container)" }}
          className="demo-panel"
          data-testid="panel-SdPane"
        >
          <SdPane value="Pane content" className="demo__pane" onChange={log}>
            <SdText value="Nested child" config={{ tone: "muted" }} />
          </SdPane>
        </SdCard>

        <SdCard
          config={{ title: "SdApplication (controls)" }}
          className="demo-panel"
          data-testid="panel-SdApplication"
        >
          <SdApplication
            config={{
              brand: "sdUI",
              theme,
              activeHref: "/dashboard",
              user: { username: "ada", role: "admin" },
              navItems: [
                { href: "/dashboard", label: "Dashboard", icon: "home" },
                { href: "/admin", label: "Admin", icon: "tools" }
              ]
            }}
            onChange={(event) => {
              log(event);
              if (event.type === "toggle-theme") {
                setTheme((current) => (current === "dark" ? "light" : "dark"));
              }
            }}
          >
            <SdText value="Application content" config={{ tone: "muted" }} />
          </SdApplication>
        </SdCard>

        <SdCard
          config={{ title: "SdPageHeader & SdBreadcrumb (controls)" }}
          className="demo-panel"
          data-testid="panel-SdPageHeader"
        >
          <SdPageHeader
            value="Signal overview"
            config={{ subtitle: "Reusable components" }}
            onChange={log}
          />
          <SdBreadcrumb
            value={[
              { id: "home", label: "Home" },
              { id: "signals", label: "Signals" }
            ]}
            onChange={log}
          />
        </SdCard>

        <SdCard
          config={{ title: "SdKpi, SdCheckbox & SdIconButton (controls)" }}
          className="demo-panel"
          data-testid="panel-SdKpi"
        >
          <SdKpi value={128} config={{ label: "Requests" }} onChange={log} />
          <div className="demo__row">
            <SdCheckbox
              value={checked}
              config={{ label: "Enabled" }}
              onChange={(event) => {
                setChecked(Boolean(payloadValue(event)));
                log(event);
              }}
            />
            <SdIconButton
              value="refresh"
              config={{ title: "Refresh", variant: "secondary" }}
              onChange={log}
            />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "SdSelect, SdTextarea & SdToast (controls)" }}
          className="demo-panel"
          data-testid="panel-SdSelect"
        >
          <SdSelect
            value={selectValue}
            config={{ label: "Source", options: SOURCES }}
            onChange={(event) => {
              setSelectValue(payloadValue(event) as SdWaveSource);
              log(event);
            }}
          />
          <SdTextarea
            value={textareaValue}
            config={{ label: "Notes", rows: 2 }}
            onChange={(event) => {
              setTextareaValue(String(payloadValue(event) ?? ""));
              log(event);
            }}
          />
          <div className="demo__row">
            <SdButton
              value="Show toast"
              config={{ variant: "secondary" }}
              onClick={() => setToast({ id: "demo", message: `Selected ${selectValue}`, type: "success" })}
            />
            <SdButton
              value="Hide toast"
              config={{ variant: "ghost" }}
              onClick={() => setToast(undefined)}
            />
          </div>
          <SdToast
            value={toast}
            onChange={(event) => {
              setToast(undefined);
              log(event);
            }}
          />
        </SdCard>

        <SdCard
          config={{ title: "SdTree (controls)" }}
          className="demo-panel"
          data-testid="panel-SdTree"
        >
          <SdTree
            value={treeValue}
            config={{ defaultExpandedIds: ["src"] }}
            eventIn={treeEventIn}
            onChange={log}
          >
            {(item, state) => (
              <li onDoubleClick={() => state.toggle()}>
                <SdIcon
                  value={state.hasChildren ? "folder" : "file"}
                  config={{ size: 14 }}
                />
                {item.title}
              </li>
            )}
          </SdTree>
          <div className="demo__row">
            <SdButton
              value="Command select"
              config={{ variant: "secondary" }}
              onClick={() => setTreeEventIn({ type: "select", payload: { key: "readme" } })}
            />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "SdSplitHandle (controls)" }}
          className="demo-panel"
          data-testid="panel-SdSplitHandle"
        >
          <div className="demo__split">
            <SdPane className="demo__split-pane" value={`${splitWidth}px`} />
            <SdSplitHandle
              config={{
                label: "Resize pane",
                sign: 1,
                onResize: (delta) => setSplitWidth((current) => Math.max(80, Math.min(400, current + delta))),
                onReset: () => setSplitWidth(224)
              }}
              onChange={log}
            />
            <SdPane value="Right pane" />
          </div>
        </SdCard>

        <SdCard
          config={{ title: "Wave components (controls)" }}
          className="demo-panel"
          data-testid="panel-SdWave"
        >
          <div className="demo__row">
            <SdSelect
              value={source}
              config={{ options: SOURCES }}
              onChange={(event) => setSource(payloadValue(event) as SdWaveSource)}
            />
            <input
              type="range"
              min={-1}
              max={1}
              step={0.05}
              value={waveValue}
              aria-label="Wave value"
              onChange={(event) => setWaveValue(Number(event.target.value))}
            />
          </div>
          <SdWave value={wave} config={{ title: "Sine", source }} onChange={log} />
          <SdWaveBar value={wave} config={{ title: "Level", source }} onChange={log} />
          <SdWaveValue value={wave} config={{ title: "Value", source }} onChange={log} />
          <SdGauge value={wave} config={{ title: "Gauge", source, min: -1, max: 1 }} onChange={log} />
        </SdCard>

        <SdCard
          config={{ title: "SdD3Graph (controls)" }}
          className="demo-panel"
          data-testid="panel-SdD3Graph"
        >
          <SdD3Graph
            config={{
              title: "Scatter",
              width: 360,
              height: 240,
              xLabel: "X",
              yLabel: "Y"
            }}
            onChange={log}
          />
        </SdCard>
      </div>

      <SdCard config={{ title: "Event log (onChange)" }} className="demo-log" data-testid="event-log">
        <ul className="demo-log__list">
          {events.map((event, index) => (
            <li key={`${event.at}-${index}`} className="demo-log__item">
              {event.type}
              {event.payload !== undefined ? ` ${JSON.stringify(event.payload)}` : ""}
            </li>
          ))}
        </ul>
      </SdCard>
    </div>
  );
};
