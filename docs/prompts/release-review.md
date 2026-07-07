# Prompt: release review

Copy the block below to cut a release of the template itself (not a downstream app
built on it).

---

You are preparing a release of `svelte-template`. Read
`docs/quality/TYPESCRIPT_STANDARD.md` (for the `pnpm validate` script chain) and
`docs/migrations/README.md` before starting.

## Release

- **Version bump:** `<current template.json version> → <next, following semver>`
- **What changed since the last release:** `<one paragraph, or a list of merged PRs/commits>`

## Steps

1. **Run the full local gate:**
   ```bash
   pnpm validate   # typecheck && lint && test:unit && build
   pnpm test:e2e   # desktop + mobile
   ```
   Both must be green. Don't cut a release on a red or skipped check.
2. **Classify the change** against semver, from the template's own perspective (not a
   downstream app's):
   - **Patch** — bug fix, docs fix, internal refactor with no convention/API change.
   - **Minor** — new component/prompt/doc, backward-compatible addition (new optional
     prop, new token that doesn't remove an old one).
   - **Major** — anything a downstream project must change to stay working (renamed
     export, removed prop, restructured design token, changed route-group convention).
3. **Bump `template.json`'s `version`** to match. This is independent of
   `package.json`'s `version`, which belongs to whatever app is built on the template
   (see `docs/migrations/README.md`).
4. **Write an upgrade note if downstream action is required.** Anything Minor or
   Major that isn't purely additive needs
   `docs/migrations/<from>-to-<to>.md` following the format in
   `docs/migrations/README.md`. A pure addition or internal refactor with zero
   downstream impact doesn't need one — say so explicitly rather than leaving it
   ambiguous.
5. **Record any significant decision as an ADR** if this release embodies one that
   isn't already captured (see `docs/adr/README.md`) — a release is a natural prompt
   to notice an undocumented architectural choice.
6. **Tag the release** following whatever tagging convention the repo's CI expects
   (e.g. `v<version>`), after the above are all committed.

## Forbidden

- Cutting a release with a failing or skipped `pnpm validate`/`pnpm test:e2e`.
- A Major-classified change with no upgrade note.
- Bumping `package.json`'s version instead of (or in place of) `template.json`'s.

## Definition of done

- [ ] `pnpm validate` and `pnpm test:e2e` both green.
- [ ] `template.json` version bumped correctly per semver.
- [ ] Upgrade note added under `docs/migrations/`, or explicitly declared unnecessary
      with a one-line reason.
- [ ] Any new significant architectural decision has an ADR.
- [ ] Release tagged.
