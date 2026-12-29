# Agent Instructions (@sonicdelay/sdui)

Reusable React 19 component library. Read `ai/rules/components.md` (props
contract + container/controls architecture) and `ai/rules/code-guideline.md`
before adding or editing a component.

## Commands

- `npm run check:components` — mechanical props-contract check.
- `npm run typecheck` — `tsc --noEmit`.
- `npm test` — Vitest + Testing Library (jsdom).
- `npm run build` — Vite library build (`dist/sdui.js`, `dist/styles.css`) plus
  TypeScript declarations (`dist/index.d.ts`).
- `npm run demo` / `npm run build:demo` — Vite demo app in `demo/`.
- `npm run verify` — all of the above in order; also runs via `prepublishOnly`.

## Architecture

- `src/models/` — `SdComponentProps`, `SdComponentEvent`, and every component's
  value/config types.
- `src/components/controls/` — dumb/presentational `Sd*.tsx` components.
- `src/components/container/` — smart/stateful or service-connected `Sd*.tsx`
  components; compose controls components.
- `src/components/index.ts` — `controlsComponents`, `containerComponents`,
  `components`, `registry`.
- `src/stylesheets/` — `theme.scss`, `components.scss`, `main.scss` (CSS entry
  imported by `src/index.ts`).
- `demo/` — standalone Vite demo that imports `@sonicdelay/sdui` via alias.

## Publish

Scoped public package (`@sonicdelay/sdui`, `publishConfig.access = public`).
Run `npm run verify`, then `npm publish` (or `npm publish --access public`).
