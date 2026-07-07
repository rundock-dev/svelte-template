# Example: feature (deep-dive)

Route: `src/routes/(marketing)/features/[feature]/+page.svelte` (or a flat
`/features/analytics` if you don't need a dynamic segment yet). Goal: sell one
capability in depth and hand off to signup/pricing.

## `<svelte:head>` (via `Seo`)

```svelte
<Seo
	title="Analytics — Acme"
	description="Real-time analytics for every project: burn-down, cycle time, and
		team throughput, out of the box."
/>
```

Write a **distinct** description per feature page — never reuse the homepage or
site-wide description. This is the page most likely to rank for a feature-specific
search query, so the description is doing real work here.

## Heading outline

```
h1  Analytics that answer real questions   (Hero title, feature-specific headline)
h2  What's included                        (manual heading above FeatureGrid)
  h3  Burn-down charts                     (FeatureGrid card title)
  h3  Cycle time
  h3  Throughput
h2  Ready to see it in action?             (CTASection title prop)
```

## Components

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { Hero, FeatureGrid, CTASection } from '$lib/components/marketing';
	import { buttonVariants } from '$lib/components/ui';
	import { resolve } from '$app/paths';
	import BarChart from '@lucide/svelte/icons/bar-chart';
</script>

<Hero
	eyebrow="Feature"
	title="Analytics that answer real questions"
	subtitle="See where work actually goes, not where the plan said it would."
>
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ size: 'lg' })}>Try it free</a>
	{/snippet}
</Hero>

<h2 class="mx-auto max-w-content px-4 text-center text-3xl font-bold tracking-tight">
	What's included
</h2>
<FeatureGrid
	columns={3}
	features={[{ title: 'Burn-down charts', description: '...', icon: BarChart }]}
/>

<CTASection title="Ready to see it in action?">
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ variant: 'secondary' })}>Try it free</a>
	{/snippet}
</CTASection>
```

Single CTA path (signup) repeated at top and bottom of the page — don't split attention
between "try it free" and "book a demo" on the same feature page.
