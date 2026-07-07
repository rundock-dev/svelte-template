<!--
  PricingSection — responsive grid of pricing tier cards. `featured` gets a
  ring emphasis + "Popular" label. CTA is a real anchor styled with
  buttonVariants so callers control the href (no hardcoded routes here).
  Usage:
    <PricingSection tiers={[{ name: 'Pro', price: '$19', period: 'mo',
      features: ['...'], ctaLabel: 'Choose Pro', ctaHref: '/signup?plan=pro', featured: true }]} />
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import Check from '@lucide/svelte/icons/check';
	import { cn } from '$lib/utils/cn';
	import {
		Card,
		CardHeader,
		CardTitle,
		CardDescription,
		CardContent,
		CardFooter,
		buttonVariants
	} from '$lib/components/ui';

	interface Tier {
		name: string;
		price: string;
		period?: string;
		description?: string;
		features: string[];
		ctaLabel: string;
		ctaHref: string;
		featured?: boolean;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		tiers: Tier[];
		class?: string;
	}

	let { tiers, class: className, ...rest }: Props = $props();
</script>

<div
	class={cn('mx-auto grid max-w-content gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3', className)}
	{...rest}
>
	{#each tiers as tier (tier.name)}
		<Card class={cn('relative flex flex-col', tier.featured && 'ring-2 ring-primary')}>
			{#if tier.featured}
				<span
					class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"
				>
					Popular
				</span>
			{/if}
			<CardHeader>
				<CardTitle>{tier.name}</CardTitle>
				{#if tier.description}
					<CardDescription>{tier.description}</CardDescription>
				{/if}
				<p class="flex items-baseline gap-1 pt-2">
					<span class="text-4xl font-bold tracking-tight">{tier.price}</span>
					{#if tier.period}
						<span class="text-sm text-muted-foreground">/{tier.period}</span>
					{/if}
				</p>
			</CardHeader>
			<CardContent class="flex-1">
				<ul class="flex flex-col gap-2 text-sm">
					{#each tier.features as feature (feature)}
						<li class="flex items-start gap-2">
							<Check class="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
							<span>{feature}</span>
						</li>
					{/each}
				</ul>
			</CardContent>
			<CardFooter>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- ctaHref is an opaque caller-supplied prop (internal or external); this library component must not import $app/paths -->
				<a
					href={tier.ctaHref}
					class={cn(buttonVariants({ variant: tier.featured ? 'primary' : 'outline' }), 'w-full')}
				>
					{tier.ctaLabel}
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</CardFooter>
		</Card>
	{/each}
</div>
