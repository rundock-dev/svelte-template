# Tailwind rules

The hard rules for writing `class` strings in this template. Violating any of these
fails review. Token definitions and rationale live in
[`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md) — this doc is the enforcement checklist.

## 1. Semantic tokens only

Every colour utility must come from this exact set (as `bg-*`, `text-*`, `border-*`,
`ring-*`, `outline-*`, `divide-*`, `from-*`/`to-*` if you ever need a gradient):

```
background foreground card card-foreground popover popover-foreground primary
primary-foreground secondary secondary-foreground muted muted-foreground accent
accent-foreground destructive destructive-foreground success success-foreground
warning warning-foreground info info-foreground border input ring
```

No other colour utility is allowed. Not `bg-blue-500`, not `text-gray-700`, not a hex,
not an `oklch()`/`hsl()` literal. If the design needs a colour that isn't in this list,
add a token to `src/app.css` first (see [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md)) — don't
reach for Tailwind's default palette as a shortcut.

## 2. No arbitrary values

Bracketed arbitrary values (`bg-[#fff]`, `h-[37px]`, `top-[3px]`, `text-[15px]`) are
banned. They bypass every scale in this document and rot the first time the token
changes. If the exact scale step you want doesn't exist, that's a signal to either use
the nearest step or extend the scale in `src/app.css` — not to hardcode it in a
component.

**Narrow approved exceptions** — the only cases where an arbitrary value is allowed, and
each one needs a `<!-- ponytail: -->`-style inline comment explaining why:

- A fixed pixel dimension required by a third-party embed (an iframe, a widget SDK)
  that dictates its own size and isn't part of our design system.
- `grid-template-columns` arbitrary values for a data table whose column widths are
  genuinely one-off and driven by content, not by the spacing scale (e.g.
  `grid-cols-[auto_1fr_auto]`) — this is a layout arbitrary value, not a colour/spacing
  one, and doesn't defeat the token system.
- A CSS custom property passed through `style` for a runtime-computed value (a chart
  bar height, a progress percentage) — never a colour, always a numeric/layout value.

If you're not sure whether a case qualifies, it doesn't — use the scale.

## 3. No one-off radius, shadow, or spacing

Use the scale, not a value that happens to look right:

- Radius: `rounded-{sm,md,lg,xl,2xl}` only.
- Shadow: `shadow-{xs,sm,md,lg,xl}` only.
- Z-index: `z-{base,dropdown,sticky,overlay,modal,popover,toast,tooltip}` only.
- Motion: `duration-{fast,base,slow}` and `ease-{standard,emphasized,decelerate}` only.

Spacing (`p-4`, `gap-2`, `mt-8`, …) uses Tailwind's default numeric scale unmodified —
that scale is not overridden by this template, so ordinary spacing utilities are fine.
The restriction is on colour/radius/shadow/z/motion, which this template DOES override
and which must stay token-driven.

## 4. Mobile-first

Write the unprefixed (smallest-viewport) class first, then layer breakpoint prefixes
for larger viewports. Never write a "desktop-first" override with an unprefixed large
layout and an `max-*:` shrink:

```svelte
<!-- correct — mobile-first -->
<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

<!-- wrong — desktop assumed, mobile is the exception -->
<div class="flex flex-row items-center justify-between max-sm:flex-col">
```

Every layout primitive in `src/lib/components/layout/` follows this — see
[`RESPONSIVE_RULES.md`](./RESPONSIVE_RULES.md) for the breakpoint scale and
per-component responsive behaviour.

## 5. `cn()` + `class?` merge convention

Every component that renders a root element accepts an optional `class?: string` prop
and merges it **last**, through `cn()` (`src/lib/utils/cn.ts` — `clsx` + `tailwind-merge`):

```svelte
<script lang="ts">
	import { cn } from '$lib/utils/cn';
	let { class: className, ...rest }: Props = $props();
</script>

<div class={cn('base classes here', className)} {...rest}>
```

`class` is a reserved word in the destructure, so it's always renamed to `className` at
the destructure site (`class: className`). Merging last means a caller's override wins
conflict resolution (`twMerge` drops the earlier conflicting utility) — e.g. a caller
passing `class="mt-8"` correctly overrides a base `mt-4`. Never concatenate classes with
a template string or `+` — that produces duplicate/conflicting utilities `twMerge` would
otherwise resolve.

## 6. Prettier owns class order

`prettier-plugin-tailwindcss` auto-sorts every class list on save/format. Don't
hand-order classes, and don't fight the sorted order in review — if `pnpm run format`
would reorder it, that's the correct order. Run `pnpm run lint` (`prettier --check .`)
before considering a component done.

## Forbidden vs correct

| Forbidden                                                            | Correct                                                                    | Why                                                       |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------- |
| `bg-blue-500`                                                        | `bg-primary`                                                               | Raw palette colour bypasses tokens                        |
| `text-gray-700`                                                      | `text-muted-foreground`                                                    | Same                                                      |
| `bg-[#3b82f6]`                                                       | `bg-primary`                                                               | Arbitrary hex                                             |
| `h-[37px]`                                                           | `h-9` / `h-10`                                                             | Arbitrary spacing — pick the nearest scale step           |
| `rounded-[10px]`                                                     | `rounded-lg`                                                               | Arbitrary radius — `rounded-lg` already resolves to 10px  |
| `shadow-[0_2px_4px_rgba(0,0,0,.1)]`                                  | `shadow-sm`                                                                | Arbitrary/one-off shadow                                  |
| `z-[999]`                                                            | `z-modal`                                                                  | Magic z-index, will eventually collide                    |
| `duration-[180ms]`                                                   | `duration-base`                                                            | Arbitrary motion timing                                   |
| `class={\`bg-primary ${className}\`}`                                | `class={cn('bg-primary', className)}`                                      | No conflict resolution, order not guaranteed              |
| Manually reordering classes to "look tidy"                           | Run `pnpm run format`                                                      | Prettier's order is the order                             |
| `class="hidden lg:flex ..." ` with no smaller-viewport intent stated | Same, but confirm it's intentionally mobile-first (hidden → shown at `lg`) | Not forbidden — just verify the direction is mobile-first |

See [`TAILWIND_USAGE.md`](./TAILWIND_USAGE.md) for how the token → utility pipeline
actually works, and [`COMPONENT_RULES.md`](./COMPONENT_RULES.md) for the full component
contract these rules serve.
