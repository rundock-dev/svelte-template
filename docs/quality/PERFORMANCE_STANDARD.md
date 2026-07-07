# Performance Standard

SvelteKit gives you SSR, per-route code-splitting, and a tiny runtime for free. Most
"performance work" in this template is not undoing those defaults — don't add a
client-only data-fetching library, a global bundle, or a web font "just in case."

## Images

- Set explicit `width`/`height` (or `aspect-ratio` in CSS) on every `<img>` — this
  reserves layout space before the image loads, which is most of what CLS (Cumulative
  Layout Shift) measures.
- `loading="lazy"` on every image below the fold; leave above-the-fold/hero images
  eager (the default) so LCP (Largest Contentful Paint) doesn't wait on a lazy image
  that was never off-screen.
- Prefer modern formats (`.webp`/`.avif`) over `.png`/`.jpg` for photographic content;
  `@sveltejs/enhanced-img` (community package, not currently installed) is the
  standard way to get responsive `srcset` + format negotiation automatically if image
  volume grows enough to justify adding it — don't hand-roll `srcset` for one or two
  images.
- SVGs (icons, the favicon) need no lazy-loading treatment — they're already tiny and
  usually inline or above the fold.

## Avoid unnecessary JS

- `@lucide/svelte` icons are imported per-icon
  (`@lucide/svelte/icons/chevron-down`), not as a barrel — this is why the pattern in
  the component brief matters: `import { ChevronDown } from '@lucide/svelte'` would
  pull the whole icon set into the graph for tree-shaking to (hopefully) undo. Always
  use the per-icon import path.
- Before adding any client-side dependency, check whether the platform already does
  it: `<details>`/`<summary>` over a JS accordion, `<dialog>`/CSS over a hand-rolled
  modal position library, CSS `:has()`/`scroll-snap` over a carousel library. This
  template already ships bits-ui for anything that genuinely needs JS (menus, dialogs,
  selects) — reach for it before a second UI-primitive dependency.
- No new runtime dependency without checking `package.json` first — the installed set
  (bits-ui, @lucide/svelte, tailwind-variants, clsx, tailwind-merge, zod, mode-watcher)
  is deliberately small. Adding a heavy client-only library (a full state-management
  framework, a large date library, a chart library for one sparkline) is a per-user
  bytes-over-the-wire cost, every time, forever.

## Prefer SSR where useful

Default to `+page.server.ts` (server load) over client-only fetching. Server-rendered
data arrives in the initial HTML — no loading spinner, no client-side waterfall,
better for both perceived performance and SEO. Reach for a `+page.ts` (universal load)
only when the same fetch must also re-run client-side (e.g. it depends on
browser-only state), and for genuinely client-only interactivity (a live filter with no
server round-trip) reach for local component state, not a route load at all. See
`docs/quality/TYPESCRIPT_STANDARD.md` for the typed-load examples.

## Code-splitting is automatic — don't fight it

SvelteKit code-splits per route by default: visiting `/` does not download the JS for
`/dashboard`. This falls out of the route-groups layout
(`(marketing) (app) (auth)`) for free — you don't configure it, and you shouldn't
undo it by, e.g., importing a heavy `(app)`-only component from the root `+layout.svelte`
(which is shared by every route and would defeat the split).

## Avoid hydration-heavy components

Every Svelte component that renders on the server also ships its hydration JS to the
client, even if it's static after first paint. Keep genuinely static content (marketing
copy, footers, static cards) as plain markup rather than wrapping it in components with
their own reactive state/effects it doesn't need. When a component IS interactive,
keep its reactive surface small — one `$state` for the thing that actually changes,
not a store subscription for data that never updates after load.

## Lazy-load below-the-fold

- Images: `loading="lazy"` (above).
- Heavy, rarely-used-on-first-paint components (a rich text editor, a chart library,
  a modal's content): dynamic `import()` behind the interaction that reveals them,
  so their JS isn't in the initial route chunk.

```svelte
<script lang="ts">
	let ChartModule = $state<typeof import('./Chart.svelte') | null>(null);

	async function loadChart() {
		ChartModule = await import('./Chart.svelte');
	}
</script>

<Button onclick={loadChart}>Show chart</Button>
{#if ChartModule}
	<ChartModule.default />
{/if}
```

Don't reach for this on components that are already small — dynamic `import()` has its
own overhead (a network round-trip, a loading state to design); it pays off for
genuinely heavy, genuinely optional content, not for every component below a scroll
position.

## Keep the bundle visible

`pnpm build` (`vite build` under the hood) prints a per-chunk size table on every run —
read it, don't just check it succeeded:

```
pnpm build
# ...
# .svelte-kit/output/client/_app/immutable/chunks/xxxx.js   42.13 kB │ gzip: 15.02 kB
```

Watch for:

- A single route's chunk growing much larger than its neighbours — usually a heavy
  import that isn't actually needed on first paint for that route.
- A dependency showing up in a chunk you didn't expect — usually a barrel import
  (`import { X } from 'big-library'` when only `X` is needed) or a shared module
  pulling something route-specific into the common chunk.

For a deeper look, add `rollup-plugin-visualizer` temporarily (not installed by
default — this template keeps `vite.config.ts` minimal) or run
`vite build --debug` for verbose module resolution; remove the analysis tooling again
once you've found what you're looking for — it's a diagnostic, not a permanent
dependency.

## Measure with Lighthouse

Run Lighthouse against the **production build** (`pnpm build && pnpm preview`), never
`vite dev` — dev-mode HMR and unminified output skew every metric. Chrome DevTools →
Lighthouse panel, or:

```bash
pnpm build && pnpm preview &
npx lighthouse http://localhost:4173 --view
```

Track Core Web Vitals (LCP, CLS, INP) over the aggregate score — the aggregate can hide
a single regressed metric. Re-run after any change to fonts, images, or the dependency
set; those three are what usually move the needle in either direction.

## No web font by default — and how to add one

`app.css`'s `--font-sans`/`--font-mono` are system font stacks (`ui-sans-serif,
system-ui, -apple-system, …`) — this is a deliberate choice, not an oversight. A system
stack means zero font-download bytes, zero FOUT/FOIT (flash of unstyled/invisible
text), and a typeface that already matches the user's OS. Every project asks "can we
add our brand font" eventually; the answer is "yes, but pay for it deliberately":

1. Self-host the font (don't load from a third-party CDN — that's a render-blocking
   cross-origin request and a privacy/perf cost). Put the files in `src/lib/assets/fonts/`.
2. Declare it with `@font-face` in `app.css`, `font-display: swap` (renders the fallback
   immediately, swaps when the font arrives — never `block`, which risks invisible text).
3. Preload the critical weight in `src/app.html`:
   `<link rel="preload" href="/fonts/whatever.woff2" as="font" type="font/woff2" crossorigin>`.
4. Update `--font-sans` in the `@theme inline` block to put the new font first, system
   stack still last as the fallback chain.
5. Re-run Lighthouse — a font addition should not regress LCP; if it does, the preload
   or `font-display` step above was skipped.

## Adapter selection

`svelte.config.js` ships `@sveltejs/adapter-auto`, which detects common hosts
(Vercel, Netlify, Cloudflare) at build time — convenient for a template, wrong for a
committed production deployment. Once you know the target host, swap to the
host-specific adapter (`adapter-vercel`, `adapter-netlify`, `adapter-cloudflare`,
`adapter-node`, `adapter-static`) — the specific adapter exposes platform features
(`adapter-auto` doesn't, e.g. Vercel's ISR config, Cloudflare's `platform.env`) and
avoids the auto-detection step at build time. This is a one-line change in
`svelte.config.js`; do it before the first real deployment, not after.
