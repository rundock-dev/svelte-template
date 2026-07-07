# Prompt: create a new component

Copy the block below, fill in the placeholders, and use it for any new UI primitive or
compound component under `src/lib/components`.

---

You are adding a new component to the SvelteKit template in this repo. Read
`docs/ui/COMPONENT_RULES.md`, `docs/ui/DESIGN_TOKENS.md`, `docs/ui/TAILWIND_RULES.md`,
`docs/quality/TYPESCRIPT_STANDARD.md`, and `docs/quality/ACCESSIBILITY_STANDARD.md`
before writing any code. Consistency with the exemplars matters more than cleverness —
copy the shape of the closest existing component, don't invent a new one.

## Component

- **Name:** `<PascalCase name, e.g. Tooltip>`
- **What it does:** `<one paragraph — what it renders, its states, its variants if any>`
- **Closest exemplar:** `<Button.svelte (plain primitive w/ tv() variants) | Switch.svelte (bits-ui wrapper) | card/ (compound) | Input.svelte (plain form control)>`

## Steps

1. **Decide single-file vs. compound.** One visual unit with no internal parts a
   caller composes → single `PascalCase.svelte` directly in `ui/` (or `layout/` for a
   page-structure primitive). Multiple parts a caller assembles (like `Card` +
   `CardHeader` + `CardContent`) → a lowercase folder with each part as its own
   `PascalCase.svelte` plus an `index.ts` barrel — copy `src/lib/components/ui/card/`.
2. **If it wraps a `bits-ui` primitive** (anything needing focus-trap, keyboard menu,
   or portal semantics — dialogs, menus, tabs, tooltips, selects, comboboxes): copy
   `Switch.svelte`'s shape. Import the namespace (`import { X as XPrimitive } from
'bits-ui'`), type `Props` as `WithoutChildrenOrChild<XPrimitive.RootProps>` (or the
   relevant part's prop type), style parts with semantic tokens keyed off
   `data-[state=…]`/`data-[highlighted]`. Read the primitive's `.d.ts` under
   `node_modules/.pnpm/bits-ui@*/node_modules/bits-ui/dist/bits/<component>/` if
   you're unsure of its exact prop/part names, or use context7 (`bits-ui`).
3. **If it has visual variants** (size, colour intent, emphasis): export a `tv()`
   recipe from a `<script module>` block, named `<name>Variants`, following
   `buttonVariants` in `Button.svelte`. Export the derived `VariantProps` types too.
4. **Type `Props`** extending `Omit<HTMLxAttributes, 'class'>` for a plain element, or
   the bits-ui primitive's own prop type for a wrapper. Always include an optional
   `class?: string`, destructured as `class: className`, merged **last** via
   `cn('base classes', className)` — never string concatenation.
5. **Semantic tokens only** — no raw palette colours, no arbitrary values. Radius/
   shadow/z/motion come from the fixed scales in `docs/ui/DESIGN_TOKENS.md`.
6. **Accessibility**: real `<button>`/`<a>`/native form elements over `div`+`onclick`;
   visible focus (`focus-visible:outline-2 focus-visible:outline-offset-2
focus-visible:outline-ring`) on anything interactive; `aria-hidden="true"` on
   decorative icons, `aria-label` on icon-only controls.
7. **No business logic.** A primitive renders and emits — no `fetch`, no store writes,
   no API calls. Data comes in via props, events go out via callback props.
8. **Add a one-line HTML comment header** describing what it is and how to use it (see
   any existing `ui/` component for the shape), then export it from the category
   barrel (`ui/index.ts` or `layout/index.ts`).

## Files

- `src/lib/components/ui/<Name>.svelte` (or `ui/<name>/` + `index.ts` for compound;
  or `layout/<Name>.svelte` for a layout primitive)
- One export line added to the relevant barrel

## Forbidden

- `export let`, `on:click`, `<slot>`, `any`, `@ts-ignore`/`@ts-expect-error`.
- Raw Tailwind palette colours (`bg-blue-500`) or bracketed arbitrary values.
- Hand-rolled focus-trap/keyboard-menu logic where a `bits-ui` primitive already
  covers it.
- A new npm dependency — this template's component set is built on what's already
  installed (`bits-ui`, `@lucide/svelte`, `tailwind-variants`, `clsx`,
  `tailwind-merge`).

## Definition of done

- [ ] `pnpm typecheck` passes.
- [ ] `pnpm lint` passes (Prettier owns Tailwind class order — don't hand-order).
- [ ] Exported from the correct barrel; import from `$lib/components/ui` (or
      `$lib/components/layout`) works.
- [ ] If the component is interactive and now used on a page with Playwright
      coverage, that spec exercises it (keyboard nav included). A standalone new
      primitive with no page using it yet needs no Playwright spec on its own — note
      this explicitly rather than skipping silently.
- [ ] Matches the closest exemplar's shape closely enough that a reviewer could not
      tell it was written by a different person/agent.
