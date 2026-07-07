# 0001. Use SvelteKit 2 with Svelte 5 runes

- **Status:** Accepted
- **Date:** 2026-07-07
- **Deciders:** Template maintainers

## Context

This repository is a starter template for production web apps: marketing pages,
authenticated dashboards, and auth flows, all in one codebase. It needs to be built on
a framework that gives SSR and file-based routing out of the box (for SEO on the
marketing side and fast first paint on the app side), ships a small client runtime, and
has a component model simple enough that both new engineers and AI coding agents can
learn the conventions from a handful of exemplar files rather than a deep framework
manual.

The realistic options in mid-2026 are React-based meta-frameworks (Next.js), Vue-based
(Nuxt), content-focused island architectures (Astro), and Svelte's own meta-framework
(SvelteKit). Svelte 5 had also just replaced its reactivity model (`let`/`$:`/stores)
with runes (`$state`/`$derived`/`$effect`/`$props`), which meant deciding whether to
adopt the new model exclusively or support both during a transition.

## Decision

We will build this template on **SvelteKit 2** with **Svelte 5** and its rune-based
reactivity as the _only_ reactivity model in the codebase.

- `compilerOptions.runes: true` is set in `svelte.config.js`, so the compiler rejects
  legacy syntax outright — no `export let`, no `on:click`, no `<slot>`. Every component
  uses `$props()`, `$state()`, `$derived()`, `$bindable()`, `$effect()`, and snippets
  (`{@render children()}`).
- Routing is SvelteKit's file-based router, organised into **route groups** —
  `(marketing)`, `(app)`, `(auth)` — so pages with different layout/auth requirements
  live in clearly separated trees without changing the URL structure.
- Internal navigation uses `resolve()` from `$app/paths`, enforced by
  `svelte/no-navigation-without-resolve` in `eslint.config.js`, rather than hand-built
  path strings.
- `@sveltejs/adapter-auto` ships by default; a real deployment swaps it for the
  host-specific adapter (see `docs/quality/PERFORMANCE_STANDARD.md`).

## Consequences

**Positive**

- Svelte compiles reactivity away at build time — no virtual DOM, no dependency-array
  footguns (`useEffect([a, b])` forgetting a dependency), which is a common class of
  agent-authored bug in hook-based frameworks. The compiler's own strictness catches
  what a dependency array can't.
- Route groups give SSR, per-route code-splitting, and layout separation for free —
  visiting `/` never downloads `(app)`-only JS.
- One reactivity model, enforced by the compiler, means there is no "which style does
  this file use" ambiguity for a newcomer or an agent to resolve before making a change.
- Smaller client bundle per interactive island than an equivalent React/Vue tree,
  which compounds with the performance stance in `docs/quality/PERFORMANCE_STANDARD.md`.

**Negative / trade-offs**

- Svelte 5 runes were new at the time of this decision — fewer battle-tested
  community patterns and third-party examples exist compared to React hooks.
- The ecosystem of ready-made component libraries is smaller than React's; this
  template leans on `bits-ui` for accessible primitives and hand-rolls the rest (see
  `docs/ui/COMPONENT_RULES.md`) rather than pulling in a mature component kit.
- Engineers coming from React/Vue need a short adjustment period for runes and
  snippets, even though the underlying concepts (state, derived values, effects) map
  directly.

**Neutral / follow-ups**

- `adapter-auto` must be swapped for a specific adapter before a real production
  deploy — this is a one-line change, tracked as a follow-up rather than blocking this
  decision.
- Route groups are currently `(marketing)` only; `(app)` and `(auth)` are added as
  those page classes are built, following the same convention.

## Alternatives considered

- **Next.js (React).** Larger ecosystem and hiring pool. Rejected: heavier client
  runtime per interactive component, and the hooks dependency-array model is a
  recurring source of subtle bugs that is harder for an automated review pass to catch
  than a compiler error.
- **Nuxt (Vue).** Similar SSR/file-routing story to SvelteKit. Rejected: the
  accessible-headless-component ecosystem this template depends on (`bits-ui`) targets
  Svelte/React first; the Vue equivalents are less mature.
- **Astro.** Excellent for content-heavy, mostly-static sites via islands
  architecture. Rejected: this template's first-class target includes an interactive
  authenticated dashboard, which fights an islands-by-default model more than it helps.
- **Plain Vite SPA (no meta-framework).** Simplest possible setup. Rejected: no SSR,
  so no good SEO story for the marketing route group, and file-based routing would have
  to be hand-rolled or bolted on via a router library.
