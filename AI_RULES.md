# AI_RULES.md — Hard rules

Imperative do/don't for anyone (human or AI) changing this repo. These are not
suggestions. If a change would violate one, stop and rethink the approach.

## Reactivity & components (Svelte 5)

- **DO** use runes: `$props()`, `$state()`, `$derived()`, `$bindable()`, `$effect()`.
- **DO** use snippets for slots: `children: Snippet`, render with `{@render children()}`.
- **DON'T** use `export let`, `$:`, `on:click`, or `<slot>`. They are legacy Svelte 4.
- **DO** type every component's props: `interface Props extends Omit<HTMLxAttributes, 'class'>`.
- **DO** accept an optional `class?` and merge it LAST with `cn()`.
- **DON'T** put `fetch`, API calls, or business logic inside a UI component. Data comes via
  props; actions via callback props. (Route `load`/actions own data.)

## Design tokens & Tailwind

- **DO** use semantic token utilities only: `bg-primary`, `text-muted-foreground`,
  `border-border`, `ring-ring`, `rounded-lg`, `shadow-md`, `z-modal`, `duration-base`, etc.
- **DON'T** use raw palette colours (`bg-blue-500`, `text-gray-700`), hex, or `oklch()`.
- **DON'T** use arbitrary values (`h-[37px]`, `bg-[#fff]`, `top-[13px]`). Use the scale.
- **DON'T** invent one-off shadows, radii, or spacing. If a token is missing, add it to
  `src/app.css` (and document it) — don't hardcode.
- **DO** be responsive and mobile-first. **DON'T** ship desktop-only layouts.

## TypeScript

- **DON'T** use `any`, implicit `any`, `@ts-ignore`, or `@ts-expect-error`.
- **DO** type `load` (`PageLoad`/`PageServerLoad`), actions (`Actions`), and API responses.
- **DO** validate ALL external input (form data, params, fetch responses) with `zod`.

## Routing & SvelteKit

- **DO** resolve internal links: `import { resolve } from '$app/paths'` →
  `href={resolve('/pricing')}`. ESLint (`svelte/no-navigation-without-resolve`) enforces this
  for links, `goto`, and `redirect`. **DON'T** hardcode internal route strings.
- **DO** keep `+page.svelte` to composition. Extract logic to `$lib`.
- **DO** keep server-only code in `.server.ts` / `$lib/server`. **DON'T** import it on the client.
- **DON'T** expose secrets. Only `PUBLIC_`-prefixed env vars may reach the browser.

## Accessibility

- **DO** use semantic HTML first; add ARIA only when semantics fall short.
- **DO** keep visible focus (`focus-visible:outline-*`) — never remove it without a replacement.
- **DO** label every form control (use `FormField`), keep one `<h1>` per page, mind contrast.
- **DO** use `bits-ui` for dialogs/menus/tabs/tooltips/selects — never hand-roll focus traps.
- **DON'T** build click-only interactions; everything must be keyboard-operable.

## Testing

- **DO** update Playwright whenever UI changes. UI work is NOT done without it.
- **DO** test both desktop and mobile viewports, and empty/loading/error/success states.
- **DON'T** leave a Vitest test without an assertion (config enforces `requireAssertions`).

## Dependencies

- **DON'T** add a dependency for what a few lines or the platform already does.
- **DO** document any new dependency (why it's needed) in the PR and, if architectural, an ADR.

## Definition of done

`pnpm validate` (typecheck + lint + unit + build) is green, Playwright is green and updated,
and **AI_REVIEW_CHECKLIST.md** passes.
