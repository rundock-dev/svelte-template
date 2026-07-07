# Layout patterns

Page-level composition patterns built from the layout primitives in
[`src/lib/components/layout/`](../../src/lib/components/layout/) (`Container`,
`Section`, `Stack`, `Grid`, `PageHeader`, `Topbar`, `Sidebar`, `AppShell`) and the `ui/`
primitives. Each pattern below names the components it's built from, its responsive
behaviour, and the a11y notes specific to it. Component-level rules live in
[`COMPONENT_RULES.md`](./COMPONENT_RULES.md); this doc is about arranging them into a
page.

Route groups: `(marketing)` for public/unauthenticated pages, `(app)` for the
authenticated product, `(auth)` for sign-in/sign-up/reset. Put a pattern in the route
group that matches its audience.

## Marketing landing

**When:** Public home page, feature pages, about — anything in `(marketing)`.

**Structure:** `Topbar` (brand + nav + CTA) → one or more `Container size="wide"` >
`Section` blocks → footer. No `Sidebar`, no `AppShell` — marketing pages are full-width
flow, not an app frame.

**Responsive:** `Topbar`'s nav collapses to just brand + actions below `sm` (build a
disclosure/menu when nav items don't fit — don't hide them with no alternative access).
`Section` supplies vertical rhythm (`py-12 sm:py-16 lg:py-20`) so every section breathes
the same amount at every size.

**A11y:** One `<h1>` per page (`PageHeader level={1}` or a bare heading in the hero —
marketing heroes are often bespoke enough not to use `PageHeader`). Ensure the CTA
button has a clear accessible name, not just "Learn more" repeated across sections.

```svelte
<Topbar>
	{#snippet brand()}<a href={homeHref}>Acme</a>{/snippet}
	{#snippet nav()}<a href={pricingHref}>Pricing</a>{/snippet}
	{#snippet actions()}<Button href={signupHref}>Get started</Button>{/snippet}
</Topbar>

<Container size="wide">
	<Section>
		<h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Headline</h1>
	</Section>
	<Section
		><Grid cols={3}
			>{#each features as f}<Card>…</Card>{/each}</Grid
		></Section
	>
</Container>
```

See `src/routes/(marketing)/+page.svelte` for the shipped placeholder version of this.

## SaaS app shell

**When:** Any authenticated page in `(app)` that needs persistent nav.

**Structure:** `AppShell` with `topbar` and `sidebar` snippets wrapping page content.
`AppShell` only arranges what you pass it — compose a real `Topbar`/`Sidebar` yourself.

**Responsive:** `Sidebar` is `hidden … lg:flex` — desktop gets a persistent column,
everything below `lg` gets none by default. If the product needs sidebar nav on mobile,
add a bits-ui `Sheet`/`Dialog`-based drawer triggered from `Topbar`'s `actions` snippet —
don't fight `Sidebar`'s own responsive class.

**A11y:** `Sidebar`'s `nav` region needs a landmark label if there's more than one `nav`
on the page (`<nav aria-label="Primary">` on the items you render inside it — `Sidebar`
renders the `<nav>` wrapper for you). Mark the active route with
`aria-current="page"` on the matching link, not just a visual highlight class.

```svelte
<AppShell>
	{#snippet topbar()}<Topbar>…</Topbar>{/snippet}
	{#snippet sidebar()}
		<Sidebar>
			{#snippet header()}<span class="font-semibold">Acme</span>{/snippet}
			<a href={dashboardHref} aria-current={isActive && 'page'} class="...">Dashboard</a>
		</Sidebar>
	{/snippet}
	<PageHeader title="Dashboard" />
</AppShell>
```

## Dashboard

**When:** The default `(app)` landing page — a grid of at-a-glance stats/widgets.

**Structure:** `AppShell` > `PageHeader` (title + optional `actions` snippet for a
primary action) > `Grid cols={3}` (or `4`) of `Card`s for stat tiles, then a `Stack`
of larger `Card`s for charts/tables below.

**Responsive:** `Grid`'s `cols` map already stacks to 1 column on mobile and scales up
at `sm`/`lg` — pass the widest layout you want (`cols={4}`) and it degrades correctly on
its own. Don't hand-write your own `grid-cols-*` breakpoints.

**A11y:** Stat tiles are not buttons unless they're actually interactive (drill-down) —
don't wrap a static number in a `<button>` just for a hover effect. If a chart conveys
data, provide the same data in an accessible form nearby (a table, or text summary) —
don't rely on the chart alone.

```svelte
<AppShell>
	{#snippet topbar()}<Topbar>…</Topbar>{/snippet}
	{#snippet sidebar()}<Sidebar>…</Sidebar>{/snippet}
	<PageHeader title="Dashboard" description="Your workspace at a glance." />
	<Grid cols={4} class="mt-6">
		<Card
			><CardHeader><CardTitle>Active users</CardTitle></CardHeader><CardContent>1,204</CardContent
			></Card
		>
	</Grid>
</AppShell>
```

## Settings

**When:** Account/workspace settings — multiple sections of forms under one page.

**Structure:** `AppShell` > `PageHeader title="Settings"` > `Stack gap="lg"` of `Card`s,
each `Card` = one settings section (`CardHeader`/`CardTitle`/`CardDescription` for the
section's purpose, `CardContent` holding a `Stack` of form fields, `CardFooter` for the
section's own Save button if sections save independently).

**Responsive:** Single column at every width — settings forms rarely benefit from a
multi-column `Grid`; keep line length readable by capping the `Container` at
`size="prose"` or `"content"`, not `"wide"`.

**A11y:** Every input pairs with a real `<label for>` (via `forms/FormField` — see
[`COMPONENT_RULES.md`](./COMPONENT_RULES.md)'s note on that folder). Group related
radios/checkboxes under a `<fieldset><legend>`. Destructive settings actions (delete
account/workspace) use `Button variant="destructive"` and a confirmation dialog — never
a single click straight to the destructive action.

```svelte
<Container size="prose">
	<PageHeader title="Settings" />
	<Stack gap="lg" class="mt-6">
		<Card>
			<CardHeader><CardTitle>Profile</CardTitle><CardDescription>…</CardDescription></CardHeader>
			<CardContent><Stack gap="md"><Input placeholder="Name" /></Stack></CardContent>
			<CardFooter><Button>Save</Button></CardFooter>
		</Card>
	</Stack>
</Container>
```

## Table-with-filters

**When:** Any list/index page — users, projects, logs — with search/filter controls
above a data table.

**Structure:** `AppShell` > `PageHeader` (title + `actions` snippet for "New X") >
`Stack gap="md"`: a filter row (`Stack direction="row" gap="sm"` of `Input`
search + `Select` filters) then the table itself in a `Card` (no `CardHeader` needed —
the table is the whole card body) wrapped in a scroll container for narrow viewports.

**Responsive:** Filter row wraps (`flex-wrap` via a custom class, since `Stack` doesn't
expose wrap — add `class="flex-wrap"` to the `Stack` when you have more than 2–3
filters). The table itself needs a horizontal scroll wrapper below the point columns
stop fitting — `<div class="overflow-x-auto"><table class="w-full">…</table></div>` —
never let a table force the whole page to scroll horizontally.

**A11y:** Real `<table>` markup with `<th scope="col">` headers — don't build a table
out of `<div>` grids, screen readers rely on table semantics for row/column navigation.
Sortable column headers are `<button>`s inside the `<th>`, not the `<th>` itself made
clickable. Pagination controls are real `<a>`/`<button>` elements with clear labels
("Next page", not just "›").

## Master–detail

**When:** Browsing a list and viewing/editing one item's detail side-by-side (an inbox,
a settings-with-many-items pattern) — desktop only; mobile pushes to a separate route.

**Structure:** `AppShell` > a two-column `Stack direction="row" gap="none"`-style flex
(or a plain `<div class="flex">` since `Stack`'s gap map doesn't include zero — see
[`RESPONSIVE_RULES.md`](./RESPONSIVE_RULES.md) note on composing raw flex when a layout
primitive's prop set doesn't fit): a scrollable list column (fixed width, e.g.
`w-80 shrink-0 border-r border-border`) and a flexible detail column (`flex-1`).

**Responsive:** Below `lg`, don't try to cram both columns — show only the list, and
navigate to a full-page detail route on selection (`/inbox` list → `/inbox/[id]`
detail). Master–detail as two visible columns is a `lg:flex` (desktop-only) pattern,
never forced onto mobile.

**A11y:** Selecting a list item should update the detail pane without a full page
reload where possible, but must still update the URL (so back/forward and
refresh work) and move focus sensibly (typically leave focus on the list item, not
silently steal it).

## Auth page

**When:** Sign in, sign up, forgot password, reset password — all of `(auth)`.

**Structure:** No `AppShell`, no `Sidebar`, no `Topbar` nav — a centred single `Card`
inside a full-viewport flex container. `CardHeader`/`CardTitle` for "Sign in", `CardContent`
holding the form (`Stack gap="md"` of labelled `Input`s + a submit `Button`), `CardFooter`
for the "Don't have an account? Sign up" link.

**Responsive:** `Card` gets a `max-w-sm`/`max-w-md` cap and centres via
`mx-auto` inside a `min-h-dvh flex items-center justify-center p-4` wrapper — this is one
of the few pages that doesn't use `Container`/`Section`, because it isn't a scrolling
document, it's a single centred task.

**A11y:** Submit on `Enter` (native `<form>` behaviour — don't intercept it). Inline
validation errors announce via the input's `aria-invalid` + `aria-describedby` pointing
at the error text (see `Input.svelte`'s `invalid` prop and
`docs/architecture/FORMS_STANDARD.md`). Autocomplete attributes set correctly
(`autocomplete="email"`, `"current-password"`, `"new-password"`) so password managers
work.

```svelte
<div class="flex min-h-dvh items-center justify-center p-4">
	<Card class="w-full max-w-sm">
		<CardHeader><CardTitle>Sign in</CardTitle></CardHeader>
		<CardContent>
			<form class="flex flex-col gap-4">
				<Input type="email" autocomplete="email" placeholder="you@example.com" />
				<Input type="password" autocomplete="current-password" />
				<Button type="submit" class="w-full">Sign in</Button>
			</form>
		</CardContent>
	</Card>
</div>
```

## Onboarding

**When:** First-run multi-step setup after sign-up, before the user reaches the main
app shell.

**Structure:** Same centred-`Card` shell as an auth page, but with a step indicator
(a `Stack direction="row" gap="sm"` of dots/labels) above the `CardTitle`, and
back/next actions in `CardFooter` (`Stack direction="row" justify="between"`:
`Button variant="ghost"` for Back, `Button` for Next/Finish).

**Responsive:** Identical single-column centred layout at every width — onboarding
steps are short-form by design, so they never need a multi-column layout. Keep the
`Card` at `max-w-md` so step content doesn't stretch to an uncomfortable line length on
desktop.

**A11y:** Announce step changes to screen readers (`aria-live="polite"` region naming
the current step, e.g. "Step 2 of 4: Workspace name") since the step indicator itself is
likely presentational dots. Don't trap keyboard focus outside the current step's `Card`,
but do move focus to the new step's heading when the step changes.

## Empty project state

**When:** A list/dashboard page with zero items yet (no projects, no team members, no
data).

**Structure:** Inside the page's normal `Container`/`AppShell`, replace the table/grid
with a centred `Stack gap="md" align="center"`: an icon (`@lucide/svelte`, `size-12
text-muted-foreground`), a short heading + `text-muted-foreground` description, and a
primary `Button` ("Create your first project"). This is a `feedback/`-folder candidate
component once more than one page needs the exact same shape — see
[`COMPONENT_RULES.md`](./COMPONENT_RULES.md)'s note on that folder.

**Responsive:** Naturally responsive — it's just a centred stack, no grid to break.
Cap width (`max-w-sm mx-auto text-center`) so the message doesn't stretch full-bleed on
a wide dashboard.

**A11y:** The empty-state icon is decorative (`aria-hidden="true"`); the heading carries
the meaning, not the icon. Make sure the empty state doesn't remove the page's normal
`<h1>` (via `PageHeader`) — the empty state replaces the _content_, not the page
structure.

## Error page

**When:** SvelteKit `+error.svelte` boundaries (404, 500) and any in-page fetch-failed
state.

**Structure:** Same centred-`Stack` shape as the empty state, but the primary action is
recovery-oriented ("Go home", "Try again") rather than creation-oriented, and the status
code/short message is visually de-emphasised (`text-muted-foreground`), not the
headline.

**Responsive:** Single centred column at every width, same as auth/onboarding.

**A11y:** The page still needs exactly one `<h1>` describing the error in plain language
("Page not found", not just "404"). Route-level errors should set the document
`<title>` to match (via `+error.svelte`'s own `<svelte:head>`), so an assistive-tech
user's page-title announcement isn't blank/generic.

## Pricing

**When:** Marketing pricing page — plan comparison, `(marketing)` route group.

**Structure:** `Container size="wide"` > `Section` > `Grid cols={3}` of `Card`s, one per
plan: `CardHeader`/`CardTitle` (plan name) + a large price line in `CardContent`, a
`Stack gap="sm"` of feature bullets, `CardFooter` with the plan's CTA `Button`. Highlight
the recommended plan with `class="border-primary shadow-lg"` on that one `Card` — don't
invent a new "featured card" component for a single border/shadow override.

**Responsive:** `Grid cols={3}` already stacks to 1 column below `sm` and 2 at `sm` —
verify 3 plans read fine stacked vertically on mobile (they will, by construction); if a
plan count changes seasonally, prefer `Grid cols={4}` over hardcoding a custom grid.

**A11y:** Price text needs its billing period spelled out for screen readers, not just
visually distinguished by font size (`<span class="sr-only"> per month</span>` if the
visual only shows "/mo"). Feature comparison bullets that use a check/cross icon must
also carry the word via visually-hidden text or `aria-label`, not rely on icon colour
alone (see `Toast.svelte`'s icon+colour pairing pattern, which never relies on colour
alone because the message text is always present too).

## Docs page

**When:** In-app or marketing documentation/help content — long-form prose.

**Structure:** `Container size="prose"` (not `"content"`/`"wide"` — long text needs a
narrower measure than app UI) wrapping an `<article class="prose dark:prose-invert">`
(the `@tailwindcss/typography` plugin — see
[`TAILWIND_USAGE.md`](./TAILWIND_USAGE.md#installed-plugins)) for the rendered
content itself, with a `PageHeader` above it for the doc title.

**Responsive:** `prose` already sets sensible measure/line-height at every width; the
only thing you control is the outer `Container` size, which is already capped at
`42rem`.

**A11y:** Rendered markdown must still produce a real heading hierarchy (`h1` → `h2` →
`h3`, no skipped levels) and real `<a>`/`<code>`/`<table>` elements — `prose` styles
whatever semantic HTML the content pipeline emits, it doesn't fix bad heading order for
you.

---

Every pattern above composes existing primitives — none of them require a new
`layout/` component. If you find yourself repeating the same 10+ line composition
across three or more pages, that's the signal to promote it into a named component
(see [`COMPONENT_RULES.md`](./COMPONENT_RULES.md)) — not before.
