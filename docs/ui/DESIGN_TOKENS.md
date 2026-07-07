# Design tokens

Every visual value in this template — colour, radius, shadow, type, motion, z-index,
container width — is defined once in [`src/app.css`](../../src/app.css) and consumed by
components as a Tailwind utility. Nothing else defines a colour or a size. Read this doc
before touching a `.svelte` file's classes.

## How the file is organised

`src/app.css` has three parts, in order:

1. **`:root` / `.dark`** — raw token values (HSL colours, one `--radius`, shadow
   strings). This is the only place a colour literal is allowed to exist.
2. **`@theme inline`** — maps each raw token to a Tailwind utility name
   (`--color-primary: var(--primary)` → `bg-primary`, `text-primary`, `border-primary`,
   `ring-primary`). `inline` means the utility references the CSS variable rather than
   baking in a resolved value, so it flips automatically when `.dark` toggles.
3. **`@layer base`** — global element defaults (body colours, focus ring, reduced-motion).

To change the design, edit `:root` / `.dark` only. Every component updates with zero
component edits, because components never reference a raw value — only the utility.

## Colour tokens

Each surface pairs with a readable foreground. Always use the pair together — never mix
`bg-primary` with a hand-picked text colour.

| Token pair                                   | Utility                                                          | Use for                                                         |
| -------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| `--background` / `--foreground`              | `bg-background` / `text-foreground`                              | Page background and default text                                |
| `--card` / `--card-foreground`               | `bg-card` / `text-card-foreground`                               | Card surfaces, panels                                           |
| `--popover` / `--popover-foreground`         | `bg-popover` / `text-popover-foreground`                         | Dropdowns, dialogs, tooltips, menus                             |
| `--primary` / `--primary-foreground`         | `bg-primary` / `text-primary-foreground`                         | Primary actions, brand accents                                  |
| `--secondary` / `--secondary-foreground`     | `bg-secondary` / `text-secondary-foreground`                     | Secondary actions, subtle fills                                 |
| `--muted` / `--muted-foreground`             | `bg-muted` / `text-muted-foreground`                             | De-emphasised text, disabled-ish surfaces, hints                |
| `--accent` / `--accent-foreground`           | `bg-accent` / `text-accent-foreground`                           | Hover/highlight state on interactive rows and items             |
| `--destructive` / `--destructive-foreground` | `bg-destructive` / `text-destructive-foreground`                 | Delete/remove actions, error emphasis                           |
| `--success` / `--success-foreground`         | `bg-success` / `text-success-foreground`                         | Success toasts, positive status                                 |
| `--warning` / `--warning-foreground`         | `bg-warning` / `text-warning-foreground`                         | Warning toasts, caution status                                  |
| `--info` / `--info-foreground`               | `bg-info` / `text-info-foreground`                               | Informational toasts, neutral status                            |
| `--border`                                   | `border-border`                                                  | Default border colour (also the global `*` default — see below) |
| `--input`                                    | `border-input`, or as a fill on unchecked switch/checkbox tracks | Form control borders and unchecked control fill                 |
| `--ring`                                     | `outline-ring` (via `focus-visible:outline-ring`)                | Focus ring colour — the only ring colour used                   |

`@layer base` sets `border-color: var(--color-border)` on `*, *::before, *::after`, so a
bare `border` utility is already the right colour — you only need `border-border` when
being explicit or overriding a different border utility.

Status colours (`success` / `warning` / `info`) exist for toasts and status badges only.
They are not part of the button variant set — see [`COMPONENT_RULES.md`](./COMPONENT_RULES.md).

## Light / dark

Dark mode is a class, not a media query: `@custom-variant dark (&:where(.dark, .dark
*));` makes every `dark:` utility apply when an ancestor has `.dark`.
[`mode-watcher`](https://www.npmjs.com/package/mode-watcher) (mounted as
`<ModeWatcher />` in `src/routes/+layout.svelte`) toggles that class on `<html>` and
persists the user's choice; `color-scheme: light dark` on `<html>` in `@layer base`
additionally makes native controls and scrollbars follow the theme without any Tailwind
class. You will rarely write `dark:` yourself — because tokens resolve through
`@theme inline`, `bg-background` already IS the right colour in both modes. Reach for
`dark:` only for a one-off that isn't token-driven (rare; treat it as a smell).

## Radius scale

One base value, everything else derives from it:

```css
--radius: 0.625rem; /* 10px */
```

| Utility       | Formula               | Resolved | Use for                                               |
| ------------- | --------------------- | -------- | ----------------------------------------------------- |
| `rounded-sm`  | `var(--radius) - 4px` | 6px      | Checkboxes, small badges, inline chips                |
| `rounded-md`  | `var(--radius) - 2px` | 8px      | Buttons, inputs, selects — the default control radius |
| `rounded-lg`  | `var(--radius)`       | 10px     | Cards, popovers, dialogs                              |
| `rounded-xl`  | `var(--radius) + 4px` | 14px     | Large surfaces, feature panels                        |
| `rounded-2xl` | `var(--radius) + 8px` | 18px     | Hero/marketing surfaces, rarely used                  |

Never write `rounded-[10px]` or any bracketed radius — pick the scale step that's
already closest and use that.

## Shadow scale

Five steps, each a layered `box-shadow` tuned per-mode (dark mode uses heavier black
shadows, not just a lower opacity of the light one, so elevation still reads on a dark
background):

| Utility     | Use for                                            |
| ----------- | -------------------------------------------------- |
| `shadow-xs` | Inputs, subtle separation from the page background |
| `shadow-sm` | Cards, list rows                                   |
| `shadow-md` | Raised panels, popovers                            |
| `shadow-lg` | Dropdown menus, toasts                             |
| `shadow-xl` | Modals/dialogs, anything above the overlay         |

## Typography

```css
--font-sans:
	ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif,
	'Apple Color Emoji', 'Segoe UI Emoji';
--font-mono:
	ui-monospace, 'SF Mono', 'JetBrains Mono', 'Fira Code', Consolas, 'Liberation Mono', monospace;
```

Both are system-stack only — no web font is downloaded by default, so there's no font
tag, no layout shift, no extra request. `font-sans` is applied globally on `body` in
`@layer base`; use `font-mono` (`font-mono` utility) for code, tokens, IDs. If a brand
needs a custom font, that's a deliberate perf trade-off — see
`docs/quality/PERFORMANCE_STANDARD.md` before adding one. There is no separate
`text-*` size/weight scale defined here: use Tailwind's built-in `text-sm` / `text-base`
/ `text-lg` / `font-medium` / `font-semibold` etc. directly — those aren't tokens because
they don't vary per brand.

## Motion

```css
--ease-standard: cubic-bezier(0.2, 0, 0, 1);
--ease-emphasized: cubic-bezier(0.3, 0, 0, 1);
--ease-decelerate: cubic-bezier(0, 0, 0, 1);
--duration-fast: 120ms;
--duration-base: 200ms;
--duration-slow: 320ms;
```

| Utility                           | Use for                                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| `ease-standard` / `duration-base` | Default for colour/opacity transitions (hover, focus) — see `Button.svelte`, `Input.svelte` |
| `ease-emphasized`                 | Enter animations that should feel deliberate (dialogs, sheets opening)                      |
| `ease-decelerate`                 | Exit animations, things settling into place                                                 |
| `duration-fast`                   | Micro-interactions (toggle thumb, checkbox tick)                                            |
| `duration-slow`                   | Larger surface transitions (panel slide-in)                                                 |

`@layer base` already collapses all of this to `0.01ms` under
`prefers-reduced-motion: reduce`. Don't special-case reduced motion yourself — it's
handled once, globally.

## Z-index layers

Named layers only — never a raw number:

| Utility      | Value | Use for                                 |
| ------------ | ----- | --------------------------------------- |
| `z-base`     | 0     | Default stacking context                |
| `z-dropdown` | 1000  | Select/combobox/menu content            |
| `z-sticky`   | 1100  | Sticky headers (`Topbar`)               |
| `z-overlay`  | 1200  | Dialog/sheet backdrop                   |
| `z-modal`    | 1300  | Dialog/sheet content                    |
| `z-popover`  | 1400  | Popovers                                |
| `z-toast`    | 1500  | `Toaster`                               |
| `z-tooltip`  | 1600  | Tooltips — always above everything else |

## Container widths

Used by the `Container` layout component (`src/lib/components/layout/Container.svelte`):

| Utility         | Value | Use for                                       |
| --------------- | ----- | --------------------------------------------- |
| `max-w-prose`   | 42rem | Long-form reading content (docs, blog, legal) |
| `max-w-content` | 72rem | Default app/marketing page width              |
| `max-w-wide`    | 96rem | Dashboards, wide tables, data-dense layouts   |

Breakpoints are Tailwind's unmodified defaults — there is no custom breakpoint token:
`sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. See
[`RESPONSIVE_RULES.md`](./RESPONSIVE_RULES.md).

## Changing the design

Edit `:root` / `.dark` in `src/app.css` directly, or run the prompt chain in
[`docs/ui/setup/`](./setup/) to regenerate them from a design brief:
`01-design-discovery-prompt.md` → `02-generate-design-tokens-prompt.md` →
`03-generate-tailwind-theme-prompt.md` → `04-generate-component-rules-prompt.md`.
