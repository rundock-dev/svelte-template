# Responsive rules

Every page and component in this template is mobile-first and responsive by default.
This doc is the checklist for what that means in practice and how it's tested.

## Mobile-first, always

Write the unprefixed class for the smallest viewport, then add breakpoint prefixes to
change behaviour at larger sizes. Never write desktop-default classes and shrink them
down with `max-*:`. See [`TAILWIND_RULES.md`](./TAILWIND_RULES.md) rule 4 for the
forbidden/correct example.

Every shipped layout primitive already does this — copy the pattern, don't invent a new
one:

| Component    | Mobile-first behaviour                                                                                                                                                |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Container`  | `px-4 sm:px-6 lg:px-8` — padding grows with viewport                                                                                                                  |
| `Grid`       | `grid-cols-1` at every step below the requested `cols`, e.g. `cols={3}` → `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`                                                 |
| `PageHeader` | `flex-col` (title above description, actions below) → `sm:flex-row sm:items-center sm:justify-between`                                                                |
| `Sidebar`    | `hidden` below `lg`, `lg:flex` — no persistent sidebar on mobile by default                                                                                           |
| `Topbar`     | Fixed `h-16` row at every width; nav/actions content itself is responsible for collapsing (see [`LAYOUT_PATTERNS.md`](./LAYOUT_PATTERNS.md)'s marketing-landing note) |
| Toaster      | `inset-x-0 bottom-0` full-width on mobile → `sm:inset-x-auto sm:right-0 sm:max-w-sm` corner toast on larger screens                                                   |

## Breakpoint scale

Tailwind's unmodified defaults — this template does not redefine breakpoints:

| Prefix | Min width | Typical device                                                                      |
| ------ | --------- | ----------------------------------------------------------------------------------- |
| (none) | 0         | Mobile phones                                                                       |
| `sm`   | 640px     | Large phones / small tablets                                                        |
| `md`   | 768px     | Tablets                                                                             |
| `lg`   | 1024px    | Small laptops — the point most "desktop" layouts (sidebars, multi-column) switch on |
| `xl`   | 1280px    | Desktops                                                                            |
| `2xl`  | 1536px    | Large desktops                                                                      |

`lg` is the de facto "desktop" threshold in this template's own components (`Sidebar`
switches at `lg`, `Grid`'s widest step is `lg`) — match it when you add a new
responsive component, rather than picking `md` or `xl` arbitrarily.

## Container widths

Use `Container`'s `size` prop rather than a bespoke `max-w-*`:

| `size`    | `max-w-*`       | rem   | Use for                                         |
| --------- | --------------- | ----- | ----------------------------------------------- |
| `prose`   | `max-w-prose`   | 42rem | Long-form text (docs, blog)                     |
| `content` | `max-w-content` | 72rem | Default app/marketing page (the prop's default) |
| `wide`    | `max-w-wide`    | 96rem | Dashboards, wide tables                         |

Full token reference: [`DESIGN_TOKENS.md`](./DESIGN_TOKENS.md#container-widths).

## Touch-target sizing

Interactive elements need a minimum hit area of **24×24px** (WCAG 2.2 SC 2.5.8, AA) —
this template's controls generally exceed that:

| Control                      | Size                                                                  | Meets                                                                                                               |
| ---------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `Button size="md"` (default) | `h-10` = 40px                                                         | AA + comfortably close to the 44px AAA guidance                                                                     |
| `Button size="lg"`           | `h-11` = 44px                                                         | AA + AAA                                                                                                            |
| `Button size="icon"`         | `size-10` = 40px                                                      | AA + close to AAA                                                                                                   |
| `Button size="sm"`           | `h-8` = 32px                                                          | AA only — a deliberate dense-UI exception (toolbars, table row actions); don't use `sm` for a page's primary action |
| `Input`/`Select`/`Textarea`  | `h-10` (Input/Select)                                                 | AA + close to AAA                                                                                                   |
| `Checkbox`/`RadioGroupItem`  | `size-4` = 16px control, but always paired with a clickable `<label>` | The label extends the effective hit area — never ship a checkbox/radio without a clicked-through label              |

When adding a new interactive primitive, default to `md`-equivalent (40–44px) sizing and
only add a smaller variant for known dense contexts, with a comment noting the trade-off
(see the `ponytail:` comment convention).

## What "responsive by default" means here

1. A new page composed entirely from `layout/` and `ui/` primitives is responsive with
   zero extra work — you don't add breakpoint classes to make `Grid`/`Container`/
   `PageHeader` behave, they already do.
2. Any custom markup you add inside those primitives (a bespoke hero, a custom table)
   is your responsibility to make mobile-first, following the same "unprefixed →
   `sm:`/`lg:`" direction.
3. A component that has no reasonable mobile layout (a true side-by-side master–detail,
   a wide data grid) should degrade to a simpler mobile view rather than being squeezed
   — see [`LAYOUT_PATTERNS.md`](./LAYOUT_PATTERNS.md#masterdetail)'s note on pushing to
   a separate route below `lg`.
4. Horizontal scroll on the page body is never acceptable. Wide content (tables, code
   blocks) gets its own `overflow-x-auto` wrapper; the page itself never scrolls
   sideways.

## Testing on both Playwright viewports

Per `playwright.config.ts`, every UI-facing spec runs on **both** configured projects —
this is not optional per-test opt-in, it's the whole suite:

```ts
projects: [
	{ name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
	{ name: 'mobile-chromium', use: { ...devices['Pixel 7'] } }
];
```

A spec under `tests/e2e/` automatically runs twice — once per project — because
Playwright fans a single spec file out across every configured project. You do not
write separate mobile/desktop test files. If a spec asserts something that's only true
at one viewport (e.g. "the sidebar is visible"), guard it explicitly rather than letting
it flake:

```ts
test('sidebar is visible on desktop only', async ({ page }, testInfo) => {
	const isDesktop = testInfo.project.name === 'desktop-chromium';
	await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible({
		visible: isDesktop
	});
});
```

Run `pnpm run test:e2e` locally before relying on CI to catch a viewport regression;
`pnpm run test:e2e:ui` / `test:e2e:headed` / `test:e2e:debug` for interactive debugging.
Tests run against the **production build** (`pnpm run build && pnpm run preview`, per
`webServer` in `playwright.config.ts`), so they also catch SSR/hydration issues the dev
server hides — don't skip straight to `pnpm run dev` when debugging a failing e2e test.
