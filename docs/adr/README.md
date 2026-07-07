# Architecture Decision Records

This directory holds the **Architecture Decision Records (ADRs)** for `svelte-template`.
An ADR is a short document that captures one significant architectural decision: the
context that forced it, the decision we made, and the consequences we accept as a
result.

We record decisions so the _reasoning_ survives. Six months from now, "why is there no
`tailwind.config.ts`?" or "why Playwright instead of Cypress?" has a written answer
instead of a shrug. Code shows what we did; ADRs explain why — which matters even more
here than usual, because this repo is a **template**: every downstream project inherits
these decisions without having sat through the discussion that produced them.

## When to write one

Write an ADR when a decision is **significant and hard to reverse**, or when it
constrains every future page/component built on top of it. For example:

- Choosing (or rejecting) a framework, meta-framework, or major dependency.
- Establishing a structural rule — the design-token system, the testing strategy, the
  strictness of the type system.
- A cross-cutting convention every contributor (human or agent) must follow.
- Anything a newcomer would reasonably ask "why is it done this way?" about.

You do **not** need an ADR for routine, easily-reversed choices — a new component, a
copy change, a one-off route, or adding a field to a form schema.

## Naming & numbering

- One file per decision: `NNNN-title-in-kebab-case.md`.
- `NNNN` is a zero-padded, monotonically increasing number (`0001`, `0002`, …). Numbers
  are never reused, even if an ADR is superseded.
- The title is a short noun phrase describing the decision, e.g.
  `0002-use-tailwind-design-tokens.md`.
- Start each new ADR from [`template.md`](template.md).

## Lifecycle

An ADR moves through these statuses:

- **Proposed** — drafted and under discussion; not yet in force.
- **Accepted** — agreed and in effect. This is the steady state.
- **Superseded by NNNN** — replaced by a later decision. The ADR stays in the directory
  (we never delete history); update its status to point at the ADR that replaced it,
  and reference this one from the new ADR.
- **Deprecated** — no longer relevant, but not directly replaced.

ADRs are immutable once accepted: to change a decision, write a **new** ADR that
supersedes the old one rather than editing the original. Small clarifications (typos,
links) are fine.

## Index

| ADR                                        | Title                                                            | Status   |
| ------------------------------------------ | ---------------------------------------------------------------- | -------- |
| [0001](0001-use-sveltekit.md)              | Use SvelteKit 2 with Svelte 5 runes                              | Accepted |
| [0002](0002-use-tailwind-design-tokens.md) | Use Tailwind v4 CSS-first design tokens                          | Accepted |
| [0003](0003-use-playwright.md)             | Use Playwright for e2e, desktop + mobile, against the prod build | Accepted |
| [0004](0004-use-typescript-strict.md)      | Use TypeScript strict mode, no `any`                             | Accepted |

## Creating a new ADR

Copy [`template.md`](template.md), give it the next number, set the status to
**Proposed**, fill it in, and add a row to the index above. Once the decision is agreed,
flip the status to **Accepted**.
