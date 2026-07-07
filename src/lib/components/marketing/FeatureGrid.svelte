<!--
  FeatureGrid — responsive grid of feature cards (icon + title + description).
  `icon` accepts any Svelte component (e.g. a @lucide/svelte icon).
  Usage:
    <FeatureGrid features={[{ title: 'Fast', description: '...', icon: Zap }]} />
-->
<script lang="ts">
	import type { Component } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';
	import { Card } from '$lib/components/ui';

	interface Feature {
		title: string;
		description: string;
		icon?: Component;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		features: Feature[];
		columns?: 2 | 3;
		class?: string;
	}

	let { features, columns = 3, class: className, ...rest }: Props = $props();
</script>

<div
	class={cn(
		'mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-16',
		columns === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3',
		className
	)}
	{...rest}
>
	{#each features as feature (feature.title)}
		<Card class="flex flex-col gap-3 p-6">
			{#if feature.icon}
				{@const Icon = feature.icon}
				<div
					class="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary [&_svg]:size-5"
					aria-hidden="true"
				>
					<Icon />
				</div>
			{/if}
			<h3 class="text-lg font-semibold">{feature.title}</h3>
			<p class="text-sm text-muted-foreground">{feature.description}</p>
		</Card>
	{/each}
</div>
