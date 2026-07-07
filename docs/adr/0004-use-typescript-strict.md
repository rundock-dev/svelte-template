# 0004. Use TypeScript strict mode, no `any`

- **Status:** Accepted
- **Date:** 2026-07-07
- **Deciders:** Template maintainers

## Context

This template is designed to be extended by both human engineers and AI coding agents,
often working on a route or component neither of them wrote. The main lever available
to catch mistakes before they reach a browser (or a reviewer) is the type checker —
but only if it's configured to actually reject the mistakes that matter: `null`/
`undefined` handling, unchecked external input (form data, `fetch` responses,
environment variables), and quietly-`any`-typed values that defeat the checker
entirely.

We needed a decision on `tsconfig.json` strictness, on whether `any` and suppression
comments (`@ts-ignore`/`@ts-expect-error`) are ever acceptable, and on how external/
untrusted input should be handled at the boundary.

## Decision

We will run TypeScript in **full strict mode** with **zero tolerance for `any`**.

- `tsconfig.json` extends `.svelte-kit/tsconfig.json` and sets `"strict": true` (which
  implies `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, etc.), plus
  `checkJs`, `resolveJsonModule`, `moduleResolution: "bundler"`. `pnpm typecheck`
  (`svelte-check`) runs this as part of `pnpm validate` and CI.
- **No `any`**, explicit or inferred. An unknown shape is typed `unknown` and narrowed
  before use, never cast away.
- **No `@ts-ignore` / `@ts-expect-error`.** A suppressed error is fixed at the type
  level (a narrow local type, e.g. `Omit<Foo, 'bar'> & { bar: string }`) rather than
  silenced.
- **Every value crossing a trust boundary is validated with `zod`, not cast** — form
  submissions, `fetch` JSON, environment variables read at runtime, webhook bodies.
  The zod-inferred type is what the rest of the codebase consumes.
- Route types (`PageLoad`, `PageServerLoad`, `Actions`, `RequestHandler`) are always
  imported from SvelteKit's generated `./$types`, never hand-written.
- Component `Props` interfaces extend the relevant `svelte/elements` HTML attribute
  type (or the relevant `bits-ui` primitive's prop type for a wrapper), omitting
  `class` so it can be redeclared as `string | undefined` and merged via `cn()`.

## Consequences

**Positive**

- An entire class of `null`/`undefined` and shape-mismatch bugs is caught at
  `pnpm typecheck` time, before a PR is even opened.
- `zod` at every boundary means downstream code trusts its own types completely —
  no defensive re-checking of a value that was already validated on the way in.
- Banning `any`/suppression comments removes the most common way a type error gets
  "fixed" without actually being fixed — which matters more, not less, when an AI
  agent is the one under time pressure to make a red check green.
- Typed `Actions`/`load` from generated `./$types` means a route's exported shape and
  its consumer (the `+page.svelte` reading `data`/`form`) can never silently drift.

**Negative / trade-offs**

- Writing a `zod` schema for every external boundary is more code than trusting
  `fetch().json()` directly — a deliberate cost, paid once per boundary, not per call
  site.
- Strict mode has a steeper on-ramp for anyone used to looser TypeScript — a
  `strictNullChecks` violation that "used to just work" now has to be handled
  explicitly.

**Neutral / follow-ups**

- No additional runtime validation library beyond `zod` (already a dependency) is
  introduced — no `io-ts`, no `yup`.
- `docs/quality/TYPESCRIPT_STANDARD.md` carries the worked examples (typed load,
  typed form actions, discriminated-union UI state) that this ADR's rule implies.

## Alternatives considered

- **Loose TypeScript (`strict: false`).** Lower friction to start. Rejected: mostly
  defeats the purpose of using TypeScript at all — the bugs strict mode catches
  (unhandled `null`, implicit `any` parameters) are exactly the ones that otherwise
  surface at runtime, in production, instead of at `pnpm typecheck`.
- **JSDoc + `checkJs`, no `.ts` files.** Avoids a build step for types. Rejected:
  weaker inference and no first-class generics or discriminated unions, both of which
  this template relies on (typed `load`/`Actions`, tagged-union UI state).
- **Plain JavaScript, no type checking.** Simplest possible setup. Rejected: no
  compile-time safety net at all — the worst fit for a template meant to be extended by
  agents that need "the code compiles" to mean something before a human reviews it.
