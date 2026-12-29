# Component props contract (MANDATORY)

Scope: every `Sd*.tsx` in `src/components/controls/` and
`src/components/container/`, registered in `src/components/index.ts`.
The reference implementation is `src/components/controls/SdDummy.tsx`.

This rule is enforced mechanically. Run `npm run check:components` before you
claim a component task is done; it exits non-zero on any violation.

## 1. Every component MUST declare its props by extending `SdComponentProps`

Import the base from `src/models/sd-component-props.ts`. Do NOT declare a
standalone props object from scratch, and do NOT reintroduce a `data` prop — the
base's data prop is named `value`.

```tsx
import type { SdComponentProps } from "../../models/sd-component-props";

interface SdThingProps extends SdComponentProps<ThingValue, ThingConfig> {}
```

`SdComponentProps` is generic over five parameters, in this order:

| Parameter    | Default            | Purpose                                           |
| ------------ | ------------------ | ------------------------------------------------- |
| `TValue`     | `unknown`          | type of `value`                                   |
| `TConfig`    | `unknown`          | type of `config`                                  |
| `TEvent`     | `SdComponentEvent` | type of `onChange` / `eventIn`                    |
| `TChildren`  | `ReactNode`        | type of `children` — widen only for a render prop |
| `TClassname` | `string`           | type of `className` — CSS class names             |

Use `TClassname` (constrained to `string`) when a component needs to restrict or
extend the CSS classes accepted through `className`.

## 2. Typed props and config

`SdComponentProps` extends `HTMLAttributes<HTMLElement>` (minus
`onChange`, `children` and `className`), so standard DOM attributes and event
handlers are typed explicitly. A component's props interface may only add
standard DOM attributes (`aria-*`, `data-*`, or React `HTMLAttributes` keys);
**any attribute that does not match `SdComponentProps` or the DOM attribute set
belongs in the component's `config` model**, with its value read from `settings`.
`className` is typed via `TClassname`.

This applies to every `Sd*.tsx` under `src/components/`, including helper
components such as `SdIcon` (`value: SdIconName`, `config: { size }`).

## 3. The mandatory props, and what they mean

| Prop       | Direction    | Meaning                                                            |
| ---------- | ------------ | ------------------------------------------------------------------ |
| `value`    | inbound      | the data the component renders. Never call it `data`.              |
| `config`   | inbound      | configuration object; merge over your defaults with a spread.      |
| `onChange` | **outbound** | the component **sends** events with `onChange({ type, payload })`. |
| `eventIn`  | **inbound**  | a `SdComponentEvent` the component **receives** and reacts to.     |
| `children` | inbound      | nested content.                                                    |
| `className` | inbound     | CSS classes for the root element (`TClassname`).                   |

## 4. Events travel over `eventIn` / `onChange`

There is no `emit()` and no global event bus. Send with `onChange`, receive with
`eventIn`.

**Sending** — call `onChange` whenever something happens:

```tsx
onChange?.({ type: "click", payload: { value } });
```

**Receiving** — handle each distinct `eventIn` exactly once. Guard on identity
with a `useRef`, because React re-renders with the same object and an unguarded
effect fires on every render. Use `useSdEventIn(eventIn, onChange, handler)`:

```tsx
useSdEventIn(eventIn, onChange, (event) => {
  if (event.type === "reload") void load();
});
```

`useSdEventIn` invokes `handler` once per new `eventIn` identity, then forwards
the event to `onChange`.

**Composing** — a component MUST let an existing DOM handler run before it
sends its own event, so hosts can still stop propagation:

```tsx
const handleClick = (event: MouseEvent<HTMLDivElement>) => {
  if (typeof rest.onClick === "function") rest.onClick(event);
  onChange?.({ type: "click", payload: { value } });
};
```

`captureSdChildEvents` (used by `SdCard` with `config.captureChildEvents`)
captures nested child events by re-cloning children that already declare an
`onChange`.

## 5. Forward DOM props and compose `className`

Destructure the props you consume, spread the remainder, and compose
`className` rather than overwriting it:

```tsx
const { value, config, eventIn, onChange, children, className, ...rest } =
  props;

return (
  <div
    {...rest}
    className={sdClass("Thing", className)}
    onClick={handleClick}
  >
    {children}
  </div>
);
```

## 6. Register new components

Add the component to `controlsComponents` or `containerComponents` in
`src/components/index.ts`, export it from `src/index.ts`, and put its value and
config types in `src/models/`. `components` and `registry` derive from those
two records automatically.

## smart and dumb (container and controls)

Components are separated into two categories:

- **Container (smart)** — lives in `src/components/container/`. May own state
  and communicate with injected services or backends (via `config.service`),
  and composes controls components. A smart component is typically a "page" or
  feature root.
- **Controls (dumb)** — lives in `src/components/controls/`. Only receives `value`,
  `config`, `eventIn`, `children` and sends events via `onChange` to its parent.
  It never fetches data or talks to services directly.
