# Example: homepage

Route: `src/routes/(marketing)/+page.svelte`. Goal: get a visitor to one primary CTA
(signup/demo) fast. See [`SEO_STANDARD.md`](../SEO_STANDARD.md) for the rules behind
each choice here.

## `<svelte:head>` (via `Seo`)

```svelte
<Seo
	title="Acme — Ship faster, worry less"
	description="Acme is the project tool for small engineering teams. Plan, ship, and
		track work in one place."
/>

<svelte:head>
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: 'Acme',
		url: 'https://example.com'
	}).replace(/</g, '\\u003c')}<\/script>`}
</svelte:head>
```

`type` is omitted (defaults to `'website'`) — correct for the homepage.

## Heading outline

```
h1  Ship faster, worry less           (Hero title)
h2  Trusted by teams like yours       (LogoCloud — actually a <p>, see below)
h2  Everything you need               (manual heading above FeatureGrid)
  h3  Fast                            (FeatureGrid card title)
  h3  Reliable
  h3  Secure
h2  What our customers say            (TestimonialSection title prop)
h2  Ready to start?                   (CTASection title prop)
```

`LogoCloud`'s "Trusted by teams like yours" renders a `<p>`, not a heading — it's a
label above a logo row, not a section topic. Don't add it to the outline as an `h2`.

## Components

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { Hero, FeatureGrid, LogoCloud, TestimonialSection, CTASection } from '$lib/components/marketing';
	import { buttonVariants } from '$lib/components/ui';
	import { resolve } from '$app/paths';
	import Zap from '@lucide/svelte/icons/zap';
</script>

<Hero eyebrow="New: v2 is here" title="Ship faster, worry less" subtitle="...">
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ size: 'lg' })}>Get started</a>
		<a href={resolve('/pricing')} class={buttonVariants({ variant: 'outline', size: 'lg' })}>
			See pricing
		</a>
	{/snippet}
</Hero>

<LogoCloud title="Trusted by teams like yours" logos={[{ name: 'Acme Corp' }]} />

<h2 class="mx-auto max-w-content px-4 text-center text-3xl font-bold tracking-tight">
	Everything you need
</h2>
<FeatureGrid features={[{ title: 'Fast', description: '...', icon: Zap }]} />

<TestimonialSection title="What our customers say" testimonials={[{ quote: '...', author: 'Ada' }]} />

<CTASection title="Ready to start?" description="...">
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ variant: 'secondary' })}>Sign up free</a>
	{/snippet}
</CTASection>
```

One CTA path repeated (signup), not three different asks. Internal links use
`resolve()` — see [`FRONTEND_SECURITY_STANDARD.md`](../../security/FRONTEND_SECURITY_STANDARD.md#safe-links).
