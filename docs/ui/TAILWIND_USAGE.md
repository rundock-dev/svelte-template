# Tailwind usage (v4, CSS-first)

How the Tailwind pipeline is wired in this template, and how to change it. The rules for
what classes you're allowed to write live in [`TAILWIND_RULES.md`](./TAILWIND_RULES.md);
this doc is about the mechanics underneath them.

## There is no `tailwind.config.ts`

Tailwind v4 is CSS-first: configuration lives in CSS, not a JS config file. This
template has no `tailwind.config.js`/`.ts` at all — everything is in
[`src/app.css`](../../src/app.css), loaded once from `src/routes/+layout.svelte`
(`import '../app.css'`). The Vite plugin (`@tailwindcss/vite` in `vite.config.ts`)
scans your source files for class names directly; there's no `content: []` glob to
maintain.

```css
@import 'tailwindcss';

@plugin '@tailwindcss/forms';
@plugin '@tailwindcss/typography';

@custom-variant dark (&:where(.dark, .dark *));
```

- `@import 'tailwindcss'` replaces the old `@tailwind base/components/utilities`
  directives.
- `@plugin '<name>'` replaces `plugins: []` in the old JS config — see
  [Installed plugins](#installed-plugins) below.
- `@custom-variant` defines a new variant. `dark` here means "apply when the element or
  an ancestor has `.dark`" — a class-based dark mode, not the `prefers-color-scheme`
  media query Tailwind ships by default.

## `@theme` — turning tokens into utilities

`@theme inline { … }` is the block that generates utility classes from CSS custom
properties. Anything you put in `--color-*`, `--radius-*`, `--shadow-*`, `--font-*`,
`--ease-*`, `--duration-*`, `--z-*`, or `--container-*` inside `@theme` becomes a real
Tailwind utility:

```css
@theme inline {
	--color-primary: var(--primary);
	/* → generates bg-primary, text-primary, border-primary, ring-primary, ... */
}
```

`inline` matters: it makes the generated utility reference the CSS variable at
paint-time (`background-color: var(--color-primary)`) instead of inlining the resolved
value at build-time. That's what lets `.dark { --primary: ... }` silently flip every
`bg-primary` in the app without regenerating any CSS.

### Adding a new utility from a token

Say the design needs a `brand` accent colour distinct from `primary`. Three steps, in
`src/app.css`:

1. Add the raw value to both `:root` and `.dark`:
   ```css
   :root {
   	--brand: hsl(280 65% 55%);
   	--brand-foreground: hsl(0 0% 100%);
   }
   .dark {
   	--brand: hsl(280 70% 65%);
   	--brand-foreground: hsl(0 0% 100%);
   }
   ```
2. Map it in `@theme inline`:
   ```css
   --color-brand: var(--brand);
   --color-brand-foreground: var(--brand-foreground);
   ```
3. Use it: `bg-brand text-brand-foreground`. Update the allowed-colour list in
   [`TAILWIND_RULES.md`](./TAILWIND_RULES.md) and
   [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md) in the same change — the token list there
   must stay exhaustive.

The same pattern applies to a new radius step, shadow step, or duration — add the raw
value, map it under the matching `@theme` prefix, done. No rebuild step beyond the
normal dev server (Vite + `@tailwindcss/vite` picks it up on save).

## Dark mode in practice

Dark mode is toggled by adding/removing the `.dark` class on `<html>`, done for you by
`<ModeWatcher />` (mounted once, in `src/routes/+layout.svelte`). You do not write
`document.documentElement.classList.toggle('dark')` anywhere — `mode-watcher` owns
that, including reading the user's OS preference on first load and persisting an
explicit choice.

Because every semantic utility (`bg-background`, `text-foreground`, `border-border`, …)
already resolves through a CSS variable that `.dark` overrides, **you almost never write
`dark:` yourself**. A component styled entirely with semantic tokens is already correct
in both modes. Reach for an explicit `dark:` variant only for something that isn't
token-driven — e.g. `dark:brightness-90` on a photograph — and treat it as rare.

```svelte
<!-- Right: token-driven, works in both modes with zero dark: classes -->
<div class="bg-card text-card-foreground border-border border">

<!-- Only if you truly need a non-token override -->
<img src={photo} class="dark:brightness-90" alt="..." />
```

`color-scheme: light dark` is also set on `<html>` in `@layer base`, so native controls
(checkboxes, scrollbars, date pickers) follow the theme without any extra work.

## Installed plugins

Two Tailwind plugins are installed, both loaded via `@plugin` in `src/app.css`:

| Plugin                    | What it does                                                                                                                   | Use it for                                                                                                                                                                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@tailwindcss/forms`      | Resets native form control (`input`, `select`, `textarea`, checkbox, radio) styling to a plain, consistently-stylable baseline | Automatic — applies to every native form element. This is why `Input.svelte` / `Textarea.svelte` don't need dozens of browser-reset overrides.                                                                                                             |
| `@tailwindcss/typography` | Provides the `prose` class family for long-form rich text                                                                      | Wrap markdown/CMS-rendered HTML you don't control node-by-node: `<article class="prose dark:prose-invert max-w-prose">`. Do NOT use `prose` on component-authored UI — style those with normal utilities per [`COMPONENT_RULES.md`](./COMPONENT_RULES.md). |

No other Tailwind plugin is installed. Don't add one to solve a problem the existing
scale/plugins already cover — see [`TAILWIND_RULES.md`](./TAILWIND_RULES.md) rule 2
before reaching for anything bracketed, and don't add a dependency for what `@theme`
already expresses.

## Where things live, at a glance

| Concern                                | File                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------- |
| All token values, `@theme`, base layer | `src/app.css`                                                                                     |
| Class-merge helper                     | `src/lib/utils/cn.ts`                                                                             |
| Vite integration                       | `vite.config.ts` (`@tailwindcss/vite` plugin)                                                     |
| Format/lint enforcement of class order | `prettier.config.js` (`prettier-plugin-tailwindcss`), run via `pnpm run lint` / `pnpm run format` |

To regenerate `src/app.css` for a new brand instead of hand-editing it, run the prompt
chain in [`docs/ui/setup/`](./setup/), specifically
`03-generate-tailwind-theme-prompt.md`.
