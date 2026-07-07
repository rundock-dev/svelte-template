# Example: pricing

Route: `src/routes/(marketing)/pricing/+page.svelte`. Goal: let the visitor pick a tier
without leaving the page.

## `<svelte:head>` (via `Seo`)

```svelte
<Seo
	title="Pricing — Acme"
	description="Simple, honest pricing. Free for small teams, Pro from $19/mo."
/>
```

No JSON-LD needed unless you want `Product`/`Offer` schema per tier — usually not worth
the upkeep unless pricing is a major organic-search entry point.

## Heading outline

```
h1  Simple pricing, no surprises   (Hero title)
h2  Plans                          (manual heading above PricingSection)
  h3  Free                         (PricingSection tier — CardTitle, level 3 default)
  h3  Pro
  h3  Enterprise
h2  Frequently asked questions      (FAQSection title prop)
h2  Ready to start?                 (CTASection title prop)
```

`PricingSection` renders each tier name via `CardTitle`, which defaults to `h3` and
takes no `level` prop of its own to override — so without a wrapping heading here the
page would skip straight from `h1` to `h3`. Add the manual `<h2>Plans</h2>` above it,
the same way [`homepage.md`](./homepage.md) and [`feature.md`](./feature.md) add one
above `FeatureGrid`.

## Components

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { Hero, PricingSection, FAQSection, CTASection } from '$lib/components/marketing';
	import { buttonVariants } from '$lib/components/ui';
	import { resolve } from '$app/paths';
</script>

<Hero title="Simple pricing, no surprises" subtitle="Cancel anytime. No hidden fees." />

<h2 class="mx-auto max-w-content px-4 text-center text-3xl font-bold tracking-tight">Plans</h2>
<PricingSection
	tiers={[
		{ name: 'Free', price: '$0', features: ['1 project', '2 seats'], ctaLabel: 'Start free', ctaHref: resolve('/signup') },
		{ name: 'Pro', price: '$19', period: 'mo', features: ['Unlimited projects', '10 seats'], ctaLabel: 'Choose Pro', ctaHref: resolve('/signup?plan=pro'), featured: true },
		{ name: 'Enterprise', price: 'Custom', features: ['SSO', 'SLA'], ctaLabel: 'Talk to sales', ctaHref: resolve('/contact') }
	]}
/>

<FAQSection
	title="Frequently asked questions"
	items={[{ question: 'Can I change plans later?', answer: 'Yes, any time from account settings.' }]}
/>

<CTASection title="Ready to start?">
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ variant: 'secondary' })}>Start free</a>
	{/snippet}
</CTASection>
```

Every `ctaHref` on this page goes through `resolve()` — `PricingSection` itself never
hardcodes a route, the caller supplies it (see the component's own usage comment).
