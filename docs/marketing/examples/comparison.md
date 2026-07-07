# Example: comparison

Route: `src/routes/(marketing)/compare/[slug]/+page.svelte` (e.g.
`/compare/acme-vs-widgetco`). Goal: rank for "X vs Y" searches and give a fair,
scannable comparison — thin/biased comparison pages get penalised in search and don't
convert anyway.

## `<svelte:head>` (via `Seo`)

```svelte
<Seo
	title="Acme vs. WidgetCo — Which is right for you?"
	description="A side-by-side comparison of Acme and WidgetCo: pricing, features,
		and who each one is built for."
/>
```

Keep the competitor's name spelled correctly and used neutrally in `title` — it's the
exact phrase people search for.

## Heading outline

```
h1  Acme vs. WidgetCo                (Hero title)
h2  Pricing                          (manual heading above the comparison table)
h2  Features                         (manual heading above the comparison table)
h2  Who each one is for              (manual heading, prose section)
h2  Frequently asked questions       (FAQSection title prop)
h2  Ready to switch?                 (CTASection title prop)
```

## Components

Reuse the existing `Table` compound component (`$lib/components/ui`) for the
comparison grid instead of a hand-rolled `<div>` grid — it already has the right
semantics (`<caption>`, `<th scope="col">`) for a data table:

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { Hero, FAQSection, CTASection } from '$lib/components/marketing';
	import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, buttonVariants } from '$lib/components/ui';
	import { resolve } from '$app/paths';
</script>

<Hero title="Acme vs. WidgetCo" subtitle="A fair, side-by-side look." />

<h2 class="mx-auto max-w-content px-4 text-3xl font-bold tracking-tight">Pricing</h2>
<Table class="mx-auto max-w-content">
	<TableHeader>
		<TableRow>
			<TableHead>Plan</TableHead>
			<TableHead>Acme</TableHead>
			<TableHead>WidgetCo</TableHead>
		</TableRow>
	</TableHeader>
	<TableBody>
		<TableRow>
			<TableCell>Starter</TableCell>
			<TableCell>$0</TableCell>
			<TableCell>$9/mo</TableCell>
		</TableRow>
	</TableBody>
</Table>

<FAQSection title="Frequently asked questions" items={[/* ... */]} />

<CTASection title="Ready to switch?">
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ variant: 'secondary' })}>Start free</a>
	{/snippet}
</CTASection>
```

Don't hardcode a "we're better at everything" table — inaccurate comparisons are both a
trust problem and a legal one (competitor claims must be factual and current).
