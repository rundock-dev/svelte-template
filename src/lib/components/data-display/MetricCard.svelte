<!--
  MetricCard — a KPI tile: label, big value, optional delta. The delta's colour
  and arrow icon reinforce the trend, but the meaning is always in the caller's
  delta text too (never colour alone). Data comes via props — no fetching here.
-->
<script lang="ts">
	import type { Component } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import TrendingDown from '@lucide/svelte/icons/trending-down';
	import { cn } from '$lib/utils/cn';

	interface Delta {
		value: string;
		trend: 'up' | 'down' | 'neutral';
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		label: string;
		value: string | number;
		delta?: Delta;
		icon?: Component;
		class?: string;
	}

	let { label, value, delta, icon: Icon, class: className, ...rest }: Props = $props();

	const trendColor: Record<Delta['trend'], string> = {
		up: 'text-success',
		down: 'text-destructive',
		neutral: 'text-muted-foreground'
	};
</script>

<div class={cn('rounded-lg border border-border bg-card p-6', className)} {...rest}>
	<div class="flex items-start justify-between gap-4">
		<div class="flex flex-col gap-1">
			<p class="text-sm text-muted-foreground">{label}</p>
			<p class="text-2xl font-semibold sm:text-3xl">{value}</p>
			{#if delta}
				<p class={cn('flex items-center gap-1 text-sm font-medium', trendColor[delta.trend])}>
					{#if delta.trend === 'up'}
						<TrendingUp class="size-4" aria-hidden="true" />
					{:else if delta.trend === 'down'}
						<TrendingDown class="size-4" aria-hidden="true" />
					{/if}
					{delta.value}
				</p>
			{/if}
		</div>
		{#if Icon}
			<Icon class="size-5 text-muted-foreground" aria-hidden="true" />
		{/if}
	</div>
</div>
