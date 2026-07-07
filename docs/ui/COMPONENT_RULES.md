# Component rules

The contract every component in `src/lib/components/` must follow. Consistency with the
exemplars listed below matters more than cleverness — copy their shape, don't invent a
new one.

## Where components live

| Folder                         | Contains                                                                                          | Status                                                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/components/ui/`       | Design-system primitives: Button, Input, Switch, Card, Toast, …                                   | Populated — the reference set                                                                                                   |
| `src/lib/components/layout/`   | Page-structure primitives: Container, Section, Stack, Grid, PageHeader, Topbar, Sidebar, AppShell | Populated                                                                                                                       |
| `src/lib/components/forms/`    | Form-composition components (label + control + hint + error wiring, e.g. `FormField`)             | `FormField`, `FormError`, `FormHint`, `SubmitButton` (primitives like `Input`/`Textarea`/`Select` stay dumb per the rule below) |
| `src/lib/components/feedback/` | Cross-page feedback surfaces (empty/loading/error/success states)                                 | `EmptyState`, `LoadingState`, `ErrorState`, `SuccessState`                                                                      |

A component belongs in `ui/` if it's a reusable, presentation-only primitive with no
opinion about a specific page. It belongs in a feature/route folder instead if it's
specific to one page's data shape.

## Runes only

Svelte 5 runes are mandatory (`svelte.config.js` sets `runes: true`). No `export let`,
no `on:click`, no `<slot>`.

| Old (forbidden)                                      | New (required)                                                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `export let value;`                                  | `let { value = $bindable() }: Props = $props();`                                                             |
| `on:click={handler}`                                 | `onclick={handler}`                                                                                          |
| `<slot />`                                           | `{@render children()}` with `children: Snippet` in `Props`                                                   |
| `<slot name="x" />`                                  | A named `Snippet` prop, e.g. `actions?: Snippet`                                                             |
| reactive `$: doubled = x * 2`                        | `const doubled = $derived(x * 2)`                                                                            |
| `import { onMount } from 'svelte'` for derived state | prefer `$derived`/`$effect`; `onMount` is still fine for DOM-only setup (see `Toast.svelte`'s dismiss timer) |

## Typed props

```ts
interface Props extends Omit<HTMLButtonAttributes, 'class'> {
	variant?: ButtonVariant;
	class?: string;
	children: Snippet;
}

let { variant = 'primary', class: className, children, ...rest }: Props = $props();
```

- Extend the matching `HTML*Attributes` type from `svelte/elements`
  (`HTMLButtonAttributes`, `HTMLInputAttributes`, `HTMLAttributes<HTMLDivElement>`, …),
  always `Omit<…, 'class'>` so you can redeclare `class` as your own merged string.
- Spread `{...rest}` onto the root element so callers can pass any native attribute
  (`id`, `data-*`, `aria-*`, event handlers) without you naming it explicitly.
- No `any`. No `@ts-ignore` / `@ts-expect-error`. Type every external input — see
  `Select.svelte`'s `items: { value: string; label: string; disabled?: boolean }[]`.
- Document non-obvious props with a `/** … */` comment directly above the field (see
  `Input.svelte`'s `invalid` prop) — that comment is what IDE tooltips show callers.

## `class?` merged last

Every component that renders a root element takes an optional `class?: string`,
destructured as `class: className`, and merged **last** through `cn()`:

```svelte
class={cn('base classes…', className)}
```

Full rules and the forbidden/correct table are in
[`TAILWIND_RULES.md`](./TAILWIND_RULES.md) — this is a component-contract requirement,
not just a style preference: a component without this prop cannot be restyled by a
caller without an ad hoc wrapper, which is exactly the kind of one-off this template
avoids.

## `children: Snippet` + `{@render}`

```svelte
<script lang="ts">
	import type { Snippet } from 'svelte';
	interface Props {
		children: Snippet;
		actions?: Snippet;
	}
	let { children, actions }: Props = $props();
</script>

{@render children()}
{#if actions}{@render actions()}{/if}
```

Make a snippet prop optional (`actions?: Snippet`) only when the caller may reasonably
omit that region — guard the render with `{#if actions}`. `children` itself is required
on anything that wraps content (see `Card.svelte`, `Button.svelte`); don't make it
optional as an escape hatch.

## Single-file vs. compound (folder + barrel)

**Single-file** — one visual unit, no sub-parts: `PascalCase.svelte` directly in the
category folder. Example: `ui/Button.svelte`, `ui/Switch.svelte`.

**Compound** — a set of parts that compose together in markup: a lowercase folder, one
`PascalCase.svelte` per part, plus an `index.ts` barrel:

```
ui/card/
  Card.svelte
  CardHeader.svelte
  CardTitle.svelte
  CardDescription.svelte
  CardContent.svelte
  CardFooter.svelte
  index.ts        # export { default as Card } from './Card.svelte'; …
```

Copy `ui/card/` for any new compound (a `Dialog`, `Tabs`, `Dropdown`, `Table` would all
follow this shape). `ui/radio-group/` is the same pattern for a two-part bits-ui
compound (`RadioGroup` root + `RadioGroupItem`).

Every category folder (`ui/`, `layout/`) has its own flat barrel
(`ui/index.ts`, `layout/index.ts`) that re-exports everything, alphabetically grouped
single-file-first then compound. Add your export there — it's the only import path
consumers should ever need:

```ts
import { Button, Card, CardHeader, toast } from '$lib/components/ui';
import { Container, Section, AppShell } from '$lib/components/layout';
```

## Variant recipes via `tv()`

When a component has visual variants, define them with `tailwind-variants` in a
`<script module>` block and export the recipe (and its derived types) so other code can
reuse the exact same styling — e.g. rendering a link that looks like a button:

```svelte
<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const buttonVariants = tv({
		base: 'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium …',
		variants: {
			variant: { primary: 'bg-primary text-primary-foreground hover:bg-primary/90', … },
			size: { sm: 'h-8 px-3 text-xs', md: 'h-10 px-4 py-2', … }
		},
		defaultVariants: { variant: 'primary', size: 'md' }
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
</script>
```

Export the type aliases too (`ButtonVariant`, `ButtonSize`) so consumers can type a
prop that accepts the same variant union without importing the whole recipe. See
`Button.svelte` in full.

## Dumb primitives — no logic, no fetch

A `ui/` primitive renders and emits. It never:

- Calls `fetch` or any API client.
- Reads from or writes to an app-level store (the toast store in
  `ui/toast/toast.svelte.ts` is the one sanctioned exception — see below).
- Contains business/validation logic. `Input`/`Textarea` accept an `invalid` boolean
  prop; they don't decide validity themselves — that's `forms/FormField`'s job upstream.
- Hardcodes a route. A component that renders a link takes the `href` as a caller-passed
  prop; library components never `import` from `$app/paths`. See `Sidebar.svelte`'s and
  `Topbar.svelte`'s doc comments — nav items are always caller-provided `<a>` elements.

The one sanctioned shared-state pattern is a `.svelte.ts` module holding transient
client-only UI state with runes — `ui/toast/toast.svelte.ts` is the reference:

```ts
export const toasts = $state<ToastItem[]>([]);
export const toast = Object.assign(
	(title: string, options?: ToastOptions) => push('default', title, options),
	{ success: …, error: …, warning: …, info: …, dismiss: dismissToast }
);
```

Use this shape only for state that has no server-side duplicate and no persistence
requirement (toasts, a command-palette-open flag, …). Anything that touches the server
is a route `load`/form action concern, not a `ui/` component concern.

## bits-ui for interactive primitives

Anything with focus-trap, roving-tabindex, or keyboard-menu semantics — dialogs, menus,
tabs, tooltips, selects, switches, checkboxes, radio groups — is a **bits-ui wrapper**,
never hand-rolled. The shape, from `Switch.svelte`:

```svelte
<script lang="ts">
	import { Switch as SwitchPrimitive, type WithoutChildrenOrChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChildrenOrChild<SwitchPrimitive.RootProps> {
		class?: string;
	}

	let { checked = $bindable(false), class: className, ...rest }: Props = $props();
</script>

<SwitchPrimitive.Root
	bind:checked
	class={cn('…', 'data-[state=checked]:bg-primary data-[state=unchecked]:bg-input', className)}
	{...rest}
/>
```

- Import the namespace as `<Name>Primitive` (`Switch as SwitchPrimitive`,
  `Checkbox as CheckboxPrimitive`, `Select as SelectPrimitive`, `RadioGroup as
RadioGroupPrimitive`).
- Extend `WithoutChildrenOrChild<X.RootProps>` (no children slot to manage) or
  `WithoutChild<X.RootProps>` (you render `children` yourself, e.g. `RadioGroup.svelte`).
- Style state with `data-[state=…]:` — bits-ui sets `data-state="checked|unchecked|open|
closed|…"` on the part; never track that state yourself in a rune.
- Read exact parts/props from the type declarations when unsure:
  `node_modules/.pnpm/bits-ui@*/node_modules/bits-ui/dist/bits/<component>/{exports,types}.d.ts`,
  or query context7 for `bits-ui` docs.

Reference wrappers already in the repo: `Switch.svelte` (single-part), `Checkbox.svelte`
(single-part with a rendered snippet for the check icon), `Select.svelte` (multi-part:
Root/Trigger/Portal/Content/Item), `radio-group/` (two-file compound: Root + Item).

## Accessibility — mandatory, not optional

- Semantic HTML first: a `<button>` for actions, an `<a>` for navigation, real `<label>`
  elements for form controls. Reach for ARIA only when semantic HTML can't express the
  pattern (that's exactly when you also reach for bits-ui).
- Every interactive custom element needs a visible focus ring:
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`.
  This is set globally for the _keyboard-focus of any focusable element_ in
  `@layer base` (`:focus-visible { outline: … }`), but interactive primitives still
  declare it explicitly so it survives `outline-none` resets bits-ui parts sometimes
  apply — copy the exact utility string from `Button.svelte`/`Switch.svelte`.
- Decorative icons get `aria-hidden="true"` (every icon in `Button.svelte`, `Toast.svelte`
  does this). An icon that IS the only label for a control instead needs `aria-label` on
  the control (see the dismiss button in `Toast.svelte`: `aria-label="Dismiss
notification"`).
- Loading/busy states set `aria-busy` and keep the label present, not replaced —
  `Button.svelte`'s `loading` prop shows a spinner alongside `{@render children()}`,
  never instead of it.
- Live regions for transient messaging: `role="status"`/`aria-live="polite"` for
  routine feedback, `role="alert"`/`aria-live="assertive"` only for errors — see
  `Toast.svelte`.
- Full standard: `docs/quality/ACCESSIBILITY_STANDARD.md`.

## Icon imports

`@lucide/svelte@1` — one icon per import, kebab-case path, PascalCase local name:

```ts
import ChevronDown from '@lucide/svelte/icons/chevron-down';
import LoaderCircle from '@lucide/svelte/icons/loader-circle';
```

Never `import { ChevronDown } from '@lucide/svelte'` (barrel import) — the per-icon path
is what keeps the bundle tree-shaken to only the icons actually used.

## Every `.svelte` file starts with a doc comment

One HTML comment block at the top of the file: what the component is, how to use it,
and any non-obvious gotcha. Match the tone of `Button.svelte`/`Select.svelte`'s
comments — a one-line usage example beats a paragraph of prose.

## Code style

Tabs for indent, single quotes, no trailing commas, print width 100 — all enforced by
Prettier (`pnpm run format` / `pnpm run lint`). Tailwind classes are auto-sorted by
`prettier-plugin-tailwindcss`; don't hand-order them (see
[`TAILWIND_RULES.md`](./TAILWIND_RULES.md)).

## Checklist before you call a component done

- [ ] Runes only — no `export let`, `on:`, or `<slot>`.
- [ ] `Props` interface extends the right `Omit<HTML*Attributes, 'class'>`; `{...rest}`
      spread onto the root element.
- [ ] `class?: string` accepted and merged last via `cn()`.
- [ ] Only semantic-token colour utilities; no arbitrary values (see
      [`TAILWIND_RULES.md`](./TAILWIND_RULES.md)).
- [ ] No `fetch`, no store writes, no business logic — data in via props, events out via
      callback props.
- [ ] Interactive elements: keyboard support, visible focus, labels; bits-ui used for
      anything with focus/keyboard-menu semantics.
- [ ] File starts with a usage doc comment.
- [ ] Export added to the category barrel (`ui/index.ts` or `layout/index.ts`).
- [ ] `pnpm run lint` and `pnpm run typecheck` are clean.

See [`UI_AGENT_BOOTSTRAP.md`](./UI_AGENT_BOOTSTRAP.md) for the full reading order and
workflow an agent follows before and after writing a component.
