# Visual / Screenshot Testing

`expect(page).toHaveScreenshot()` catches regressions no assertion would: spacing,
colour-token drift, a broken responsive layout, a missing icon. Use it selectively —
screenshots are the highest-maintenance assertion type in the suite
(`docs/quality/PLAYWRIGHT_STANDARD.md`).

## How snapshots are organised

```ts
snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}-{projectName}{ext}'
```

A call in `tests/e2e/home.spec.ts`:

```ts
await expect(page).toHaveScreenshot('hero.png');
```

produces two baseline files, one per project, so desktop and mobile never overwrite
each other:

```
tests/e2e/__screenshots__/home.spec.ts/hero-desktop-chromium.png
tests/e2e/__screenshots__/home.spec.ts/hero-mobile-chromium.png
```

Commit these baseline PNGs — they're the source of truth for "unchanged."

## Which screens to snapshot

Not every screen. Pick screens where a diff would mean a _design_ regression, not a
logic bug:

- Key marketing screens: the landing hero (`src/routes/(marketing)/+page.svelte`),
  pricing, anything mostly layout/typography.
- Key app screens: dashboard shell, a data-dense table/list view, empty states.
- Both viewports, always — desktop and mobile layouts diverge (stacked nav, hidden
  sidebar) and each is a separate regression surface.
- Skip screens where only content/logic matters (a settings page whose only variable
  is text) — an assertion test already covers it more cheaply.

## Updating baselines

```bash
pnpm exec playwright test --update-snapshots
```

Run this after an intentional visual change, review the diffed PNGs in the commit
before pushing (a baseline update is invisible in a normal code review otherwise), and
never run it to silence a failure you haven't looked at — that defeats the test.

## Masking dynamic content

Anything the page renders from `Date.now()`, `Math.random()`, or live data (a
`formatRelativeTime`/`formatDate` timestamp, a randomly-generated avatar) diffs on
every run unless masked:

```ts
await expect(page).toHaveScreenshot('dashboard.png', {
	mask: [page.getByTestId('last-updated')]
});
```

Prefer masking the specific dynamic element over freezing the whole page's clock —
it's more explicit about _why_ that element is excluded. If a screen's content is
fully seeded/deterministic in the test, you don't need this at all.

## Keeping snapshots stable

- **Fonts** — `src/app.css` uses only system font stacks (`--font-sans`/`--font-mono`,
  no web-font download) — there's no font-swap flash to race against in the first
  place.
- **Motion** — `app.css` disables all animation/transition durations under
  `prefers-reduced-motion: reduce`. Emulate it in the test so nothing is mid-transition
  when the screenshot fires:

  ```ts
  test('dashboard matches baseline', async ({ page }) => {
  	await page.emulateMedia({ reducedMotion: 'reduce' });
  	await page.goto('/dashboard');
  	await expect(page).toHaveScreenshot('dashboard.png');
  });
  ```

- **Dark mode** — there's no manual theme toggle yet; `mode-watcher` follows the OS
  `prefers-color-scheme`. Snapshot both themes with `page.emulateMedia({ colorScheme:
'dark' })` before `goto`, so token/contrast regressions in `.dark` don't go
  unnoticed.
- **Wait for the real end state** — assert the content you expect is visible
  (`await expect(locator).toBeVisible()`) immediately before the screenshot call, so
  you're never racing a render.

## Visual test vs. assertion test

| Use a screenshot when…                                           | Use an assertion when…                                                            |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| The bug would be "it looks wrong" (spacing, colour, broken grid) | The bug would be "it does the wrong thing" (wrong data, broken submit, wrong URL) |
| The screen is mostly layout/visual design                        | The screen's job is logic/interaction                                             |
| You want one test to catch _any_ unintended visual drift         | You know exactly what should be true and can name it                              |

Default to assertions. Layer a screenshot on top only for screens where a visual
regression would otherwise slip past every assertion (see "which screens" above).
