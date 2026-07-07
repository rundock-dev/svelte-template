# Template upgrade guide

`svelte-template` is a starter template. Downstream projects are created by copying or
forking it, then diverge as they add their own routes, components, and business logic.
When the template itself improves — a new component convention, a dependency bump, a
structural change to the design-token system — those improvements don't automatically
flow into projects that already forked it.

This directory holds **upgrade notes** that describe, version to version, what changed
in the template and how a downstream project adopts those changes by hand.

## How versions are tracked

The template records its identity and version in a `template.json` file at the
repository root:

```json
{
	"name": "svelte-template",
	"version": "1.2.0"
}
```

- **`name`** identifies the template.
- **`version`** is the template's own [semver](https://semver.org/) version, bumped
  when a release is cut (see [`docs/prompts/release-review.md`](../prompts/release-review.md)).
  It is independent of `package.json`'s `version` field — that field belongs to
  whatever app a downstream project builds on top of the template and is expected to
  diverge immediately.

A downstream project should record which template version it was generated from (keep
the `template.json` it was created with, or note the version in its own README). That
pinned version is the starting point for upgrades.

## How upgrade notes are published

When a template release requires downstream action, we add an upgrade note here named
for the version range it bridges:

```
docs/migrations/<from>-to-<to>.md
```

For example `docs/migrations/1.1.0-to-1.2.0.md`. Each note covers exactly one version
step, so a project several versions behind applies the notes in sequence:
`1.0.0 → 1.1.0 → 1.2.0`, one file at a time.

Releases that need no downstream changes (a new prompt, a docs fix, an internal
refactor with no API/convention change) don't need a note — the absence of a file
between two versions means "nothing to do to upgrade across this step."

## How a downstream project applies an upgrade

1. **Find your current template version.** Read the `template.json` version your
   project was generated from (or last upgraded to).
2. **List the notes in between.** Read every `<from>-to-<to>.md` in this directory
   that sits between your version and the target version, in order.
3. **Apply each note in sequence.** Each note tells you what changed and how to adopt
   it in your (now diverged) codebase — file moves, renamed exports, new design
   tokens, component prop changes, dependency bumps. Apply one version step at a time
   so problems are easy to isolate.
4. **Run the checks.** After each step, run `pnpm validate`
   (`typecheck && lint && test:unit && build`) and `pnpm test:e2e` to confirm your
   project still typechecks, lints, and passes its behavioural tests.
5. **Bump your recorded version.** Update the template version your project tracks
   (its own `template.json`) to the version you upgraded to.

Because downstream projects diverge from the template, these notes are **guidance, not
an automated patch** — adapt each change to your project's current shape (your own
routes, your own component variants) and review the result, including a Playwright run
if the change touches anything render-affecting.

## Upgrade note format

Each `<from>-to-<to>.md` should follow this shape:

```markdown
# Upgrade 1.1.0 → 1.2.0

## Summary

One or two sentences on what changed and why it matters downstream.

## Breaking changes

- What breaks and what you must do about it.

## Steps

1. Concrete, ordered actions (file moves, renamed exports, new tokens, dependency
   bumps).
2. …

## Verification

- Commands to run and what a successful result looks like (`pnpm validate` passes,
  `pnpm test:e2e` passes, the app still builds).

## Notes

- Anything optional, or context worth knowing.
```

### Example entry

```markdown
# Upgrade 1.1.0 → 1.2.0

## Summary

`Select.svelte` gained a `multiple` prop backed by bits-ui's multi-select mode; the
`items` prop shape is unchanged.

## Breaking changes

- None. `multiple` defaults to `false`, so existing single-select usage is unaffected.

## Steps

1. Update `bits-ui` to `^2.19.0` (`pnpm update bits-ui`).
2. Where a multi-select is actually wanted, pass `multiple` and bind `value` to a
   `string[]` instead of a `string`.

## Verification

- `pnpm validate` passes.
- Any page using `Select` still renders and submits correctly —
  `pnpm test:e2e` passes for the affected specs.

## Notes

- No design-token changes in this release.
```
