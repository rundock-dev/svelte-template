<!-- Keep PRs small and focused. Delete sections that don't apply. -->

## What & why

<!-- What does this change and why? Link the issue: Closes #123 -->

## Type of change

- [ ] Feature
- [ ] Fix
- [ ] Refactor / chore
- [ ] Docs
- [ ] UI / design-system change

## Checklist

- [ ] `pnpm run typecheck` passes
- [ ] `pnpm run lint` passes
- [ ] `pnpm run test:unit` passes
- [ ] `pnpm run build` passes

### If this changes UI (required)

- [ ] Uses semantic design tokens only — no raw colours / arbitrary values (`docs/ui/TAILWIND_RULES.md`)
- [ ] Responsive: verified on mobile **and** desktop
- [ ] Accessible: keyboard-navigable, visible focus, labelled controls (`docs/quality/ACCESSIBILITY_STANDARD.md`)
- [ ] Playwright coverage added/updated and passing (`pnpm run test:e2e`) — **UI work isn't done without it**

## Screenshots / notes

<!-- Before/after screenshots for UI changes; anything reviewers should know. -->
