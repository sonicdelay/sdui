# @sonicdelay/sdui

Reusable React 19 components (TypeScript, SCSS, Tailwind CSS 4, Vite) following
the `SdComponentProps` contract and the container (smart) / controls (dumb)
architecture. Full rules: [`ai/rules/components.md`](ai/rules/components.md).

```bash
npm install @sonicdelay/sdui
```

```tsx
import { SdButton } from "@sonicdelay/sdui";
import "@sonicdelay/sdui/styles.css";

export const Save = () => (
  <SdButton value="Save" config={{ variant: "primary" }} onChange={console.log} />
);
```

Styles: `@sonicdelay/sdui/styles.css` bundles Tailwind utilities and component
SCSS; `@sonicdelay/sdui/tailwind.css` and `@sonicdelay/sdui/scss` are available
separately. Dark mode toggles the `dark` class on `<html>`; `--sd-*` tokens live
in `src/stylesheets/theme.scss`.

## Contract

`SdComponentProps<TValue, TConfig, TEvent, TChildren, TClassname>` provides
`value`, `config`, `eventIn`, `onChange`, `children`, `className` (typed by
`TClassname`), and typed `HTMLAttributes` DOM props.
Non-DOM attributes belong in `config` (e.g. `SdInput`'s `config.name`); inbound
events are handled once per distinct object identity via `useSdEventIn`.
`npm run check:components` enforces this for every `Sd*.tsx`.

## Components

Controls: `SdApplication`, `SdBadge`, `SdBreadcrumb`, `SdButton`, `SdCard`,
`SdCheckbox`, `SdD3Graph`, `SdDummy`, `SdGauge`, `SdIconButton`, `SdInput`,
`SdKpi`, `SdPageHeader`, `SdSelect`, `SdSplitHandle`, `SdText`, `SdTextarea`,
`SdToast`, `SdTree`, `SdWave`, `SdWaveBar`, `SdWaveValue`.
Container: `SdCounter`, `SdDirectory`, `SdPane`.

All are exported individually and via `components`, `controlsComponents`,
`containerComponents`, and `registry`.

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` / `npm run demo` / `npm run storybook` | Watch build, interactive demo, Storybook |
| `npm test` / `npm run test:storybook` / `npm run test:playwright` | Unit, Storybook play, E2E tests (`npm run test:all`) |
| `npm run check:components` / `npm run typecheck` | Contract and TypeScript checks |
| `npm run build` / `npm run build:demo` | Library and demo builds |
| `npm run verify` | Full check/build test pipeline (also runs on `prepublishOnly`; excludes Storybook) |
| `npm run verify:all` | `verify` plus Storybook build and play tests |
| `npm run pack:dry` / `npm run publish:npm` | Inspect tarball / publish publicly |

## License

[CC-BY-ND-4.0](./LICENSE) — use and share with attribution to `sonicdelay`, no
derivatives.
