# UI agent bootstrap

Read this file first, before changing any UI in this repo. It's the checklist, not the
reference — each step links to the doc with the actual rules.

## Mandatory reading order (before writing any UI code)

1. [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md) — every colour/radius/shadow/motion/z-index
   token that exists. If a value you need isn't here, you add it here first.
2. [`TAILWIND_RULES.md`](./TAILWIND_RULES.md) — the hard class-writing rules (semantic
   tokens only, no arbitrary values, `cn()` merge convention).
3. [`COMPONENT_RULES.md`](./COMPONENT_RULES.md) — the component contract (runes, typed
   props, single-file vs compound, bits-ui, a11y).
4. [`LAYOUT_PATTERNS.md`](./LAYOUT_PATTERNS.md) — how pages compose from layout
   primitives; check for an existing pattern before inventing page structure.
5. `docs/quality/PLAYWRIGHT_STANDARD.md` — e2e conventions (desktop + mobile projects,
   prod-build testing, selectors).
6. `docs/quality/TYPESCRIPT_STANDARD.md` — strictness rules, no `any`, typing external
   input.

Skipping straight to step 3 is the most common mistake — a component that's perfectly
typed but uses `bg-blue-500` or a `rounded-[6px]` still fails review.

## Where UI code belongs

| You're building…                                                      | Goes in                                                       |
| --------------------------------------------------------------------- | ------------------------------------------------------------- |
| A reusable, presentation-only primitive (button, input, dialog, card) | `src/lib/components/ui/`                                      |
| Page-structure scaffolding (container, grid, app shell, sidebar)      | `src/lib/components/layout/`                                  |
| Form composition (label + control + error wiring)                     | `src/lib/components/forms/`                                   |
| Cross-page feedback surface (empty state, skeleton, alert)            | `src/lib/components/feedback/`                                |
| A specific page's markup                                              | `src/routes/` route groups — `(marketing)`, `(app)`, `(auth)` |
| A class-merge/formatting helper                                       | `src/lib/utils/`                                              |

Full folder rationale: [`COMPONENT_RULES.md`](./COMPONENT_RULES.md#where-components-live).

## How to add a component

1. Decide single-file vs. compound (folder + `index.ts` barrel) — see
   [`COMPONENT_RULES.md`](./COMPONENT_RULES.md#single-file-vs-compound-folder--barrel).
2. Copy the shape of the closest exemplar, don't start from a blank file:
   - Plain primitive with variants → `ui/Button.svelte`
   - Simple form control → `ui/Input.svelte`
   - bits-ui interactive wrapper → `ui/Switch.svelte` (single-part) or
     `ui/Select.svelte` (multi-part)
   - Compound component → `ui/card/`
   - Shared client-only state → `ui/toast/toast.svelte.ts`
   - Layout/page-structure primitive → `layout/Container.svelte` or `layout/Grid.svelte`
3. Start the file with a one-block usage doc comment.
4. Type `Props` as `interface Props extends Omit<HTML*Attributes, 'class'> { … }`,
   destructure `class: className`, spread `{...rest}`.
5. Style with semantic tokens and the approved scales only — no raw colours, no
   arbitrary values.
6. If it's interactive (menu/dialog/tabs/tooltip/select/switch/checkbox/radio), wrap
   bits-ui — don't hand-roll focus/keyboard handling.
7. Add the export to the category barrel (`ui/index.ts` or `layout/index.ts`),
   alphabetical within its group.
8. Run through the [`COMPONENT_RULES.md`](./COMPONENT_RULES.md#checklist-before-you-call-a-component-done)
   checklist.

## How to update tests

- Component/behavioural coverage lives in Playwright specs under `tests/e2e/` — every
  spec runs against **both** `desktop-chromium` and `mobile-chromium` projects
  automatically (see [`RESPONSIVE_RULES.md`](./RESPONSIVE_RULES.md#testing-on-both-playwright-viewports)).
  Add/update a spec whenever you add a page or change user-visible behaviour.
- Vitest (`src/**/*.{test,spec}.ts`, node environment only) is for pure logic — a
  utility in `src/lib/utils/`, a `.svelte.ts` state module's exported functions. It is
  not for rendering components; component-level testing is the documented optional
  add-on, not the default here.
- A non-trivial branch/loop/parser you add to a `.ts` util needs at least one Vitest
  case that fails if the logic breaks — see the root `CLAUDE.md`/global conventions on
  leaving a runnable check behind non-trivial logic.

## How to finish

Run, in order, before calling UI work done:

```bash
pnpm run lint        # prettier --check . && eslint .
pnpm run typecheck   # svelte-kit sync && svelte-check
pnpm run test:unit   # vitest run
pnpm run test:e2e    # playwright test — builds + previews first
```

Or just `pnpm run validate`, which runs typecheck → lint → test:unit → build in one
shot (it does not run `test:e2e` — run that separately for UI-facing changes). All four
must be clean; a component that "looks right" in the browser but fails `typecheck` or
`lint` is not done.

## Quick reference — the rules you'll break if you're not careful

- No raw Tailwind colour, hex, or arbitrary value — ever (`TAILWIND_RULES.md`).
- No `export let` / `on:click` / `<slot>` — Svelte 5 runes only (`COMPONENT_RULES.md`).
- Every component takes `class?: string`, merged last via `cn()`.
- No `fetch`/store-writes/business logic inside a `ui/` primitive.
- No hardcoded routes inside a library component — `href` comes in as a prop.
- Interactive = bits-ui. Don't hand-roll a dialog/menu/tabs/select/switch.
- Mobile-first classes, `lg` is the desktop threshold, no page-level horizontal scroll.
- Every spec targets both Playwright projects; tests run against the prod build.
