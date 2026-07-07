# Prompt: refactor UI code

Copy the block below to restructure existing UI code without changing its observable
behaviour.

---

You are refactoring UI code in this SvelteKit template. Read
`docs/ui/COMPONENT_RULES.md`, `docs/quality/TYPESCRIPT_STANDARD.md`, and
`docs/quality/PLAYWRIGHT_STANDARD.md` first. The goal is a smaller/cleaner diff with
**identical** behaviour — if behaviour needs to change too, that's a feature change,
not a refactor; split it into a separate task.

## Scope

- **What's being refactored:** `<file(s)/component(s), and the specific structural problem — duplication, wrong location, outgrown single-file component, etc.>`
- **What must NOT change:** `<visual output, public prop API, route URLs, etc. — be explicit>`

## Steps

1. **Establish the baseline first.** Run whatever Playwright spec(s) currently cover
   the affected screen(s) and confirm they pass _before_ you change anything. If no
   spec exists yet, that's a signal to add one before refactoring (you need a
   behaviour baseline to refactor against) — see `docs/quality/UI_TESTING_PROMPT.md`.
2. **Keep the prop API stable** unless the refactor's explicit purpose is to change
   it. If a prop genuinely must change, find every call site
   (`grep -rn '<ComponentName' src`) and update all of them in the same change — a
   sibling caller left on the old API is a bug, not a follow-up.
3. **Keep barrel exports intact.** If a component moves file or folder, update its
   `index.ts` export line in the same change; don't leave a barrel pointing at a path
   that no longer exists.
4. **Don't mix a refactor with a feature change or a drive-by fix.** If you spot an
   unrelated bug or improvement while refactoring, note it and leave it for a separate
   change — this keeps the diff reviewable and keeps "did behaviour change" a yes/no
   question.
5. **Re-run the exact same Playwright specs, unmodified**, after the refactor. This is
   the actual proof the refactor didn't change behaviour — Playwright tests the
   rendered output and interaction, not the internal file structure, so an unmodified
   passing spec is strong evidence nothing observable moved.

## Forbidden

- Renaming things outside the stated scope "while you're in there."
- Changing a component's visual output, prop shape, or exported barrel name without
  updating every caller and calling it out explicitly as a breaking change.
- Skipping the baseline-test step because "it's just a refactor" — that's exactly the
  claim the baseline exists to verify.

## Definition of done

- [ ] `pnpm typecheck` and `pnpm lint` pass.
- [ ] The same Playwright specs that passed before the refactor still pass, unmodified
      (or, if the API intentionally changed, every affected spec is updated and still
      green).
- [ ] Every caller of a changed export/prop is updated — verified by grep, not by
      memory.
- [ ] The diff contains no unrelated feature change or drive-by fix.
