# Guidelines

## Framework

- React 19 + TypeScript + Vite (library mode), SCSS via `sass-embedded`.
- Vitest + Testing Library for component tests.

## Common

- One concern per file.
- Type definitions, interfaces, enums, and TypeScript declarations live in
  `src/models/*`.
- All local imports use explicit `.ts`/`.tsx`-free ESM paths resolvable by
  TypeScript's `Bundler` resolution.

## SD components

- Name them with the `Sd` prefix.
- Do not include comments inside component files.
- Store controls components in `src/components/controls/Sd*.tsx` and container
  components in `src/components/container/Sd*.tsx`.
- Extend `SdComponentProps` from `src/models/sd-component-props.ts` without a
  wildcard index signature; use its `TClassname` parameter for CSS classes.
- Use the optional props `value`, `config`, `onChange`, `eventIn`, `children`,
  and `className` plus typed, forwarded DOM props.
- Incoming and outgoing events follow the `{ type, payload }` shape.
- Incoming events use the `eventIn` prop; outgoing events use `onChange`.
- `config` holds the component's setup.
- Do not use utility/framework CSS classes inside the component; accept
  `className` instead.
- Component CSS lives in `src/stylesheets/components.scss`, design tokens in
  `src/stylesheets/theme.scss`.

## Actions

`{ type: string, payload?: unknown }`
