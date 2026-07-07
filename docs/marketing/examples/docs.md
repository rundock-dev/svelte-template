# Example: docs page

Route: `src/routes/docs/[slug]/+page.svelte` (own top-level route, not under
`(marketing)` — docs need a sidebar/TOC layout, not a marketing shell). Goal:
comprehension, not conversion — no marketing sections here at all.

## `<svelte:head>` (via `Seo`)

```svelte
<Seo
	title="Getting started — Acme docs"
	description="Install Acme, connect your first project, and invite your team in
		under five minutes."
	type="article"
/>
```

`type="article"` (not the `website` default) — docs and blog content are article-shaped
for Open Graph purposes.

## Heading outline

```
h1  Getting started                (PageHeader title, level=1 — no Hero on docs pages)
h2  Install
h2  Connect your first project
  h3  Import from GitHub
  h3  Start from scratch
h2  Invite your team
```

`h2`/`h3` here come straight from the doc's own Markdown/content structure — the doc's
table of contents and the rendered heading outline should be the same list, in the same
order. Don't let a sidebar TOC diverge from the actual `<h2>`/`<h3>` elements on the page.

## Components

Docs pages compose from `$lib/components/layout`, not `$lib/components/marketing` —
`Hero`/`FeatureGrid`/etc. don't belong here:

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { AppShell, Sidebar, PageHeader, Container } from '$lib/components/layout';
	import { resolve } from '$app/paths';
</script>

<Seo title="Getting started — Acme docs" description="..." type="article" />

<AppShell>
	{#snippet sidebar()}
		<Sidebar>
			<!-- doc nav links, each via resolve() -->
		</Sidebar>
	{/snippet}
	<Container class="max-w-prose">
		<PageHeader title="Getting started" level={1} />
		<!-- prose content: h2/h3 sections, matching the sidebar TOC -->
	</Container>
</AppShell>
```

Check the real `AppShell`/`Sidebar` prop signatures before wiring this up — this is an
illustrative composition, not a verbatim snippet copied from an existing docs route
(none exists in this template yet). Add a "last updated" date near the title (see
[`SEO_STANDARD.md`](../SEO_STANDARD.md#marketing-vs-content-page-guidelines)) and
prev/next links at the bottom, each wrapped in `<nav aria-label="…">` so they're a
distinct landmark from the main sidebar nav.
