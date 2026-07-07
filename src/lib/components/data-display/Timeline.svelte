<!--
  Timeline — vertical list of events on a connecting line. Pass `items` in
  chronological order; each renders a marker (icon or dot), a title, and an
  optional description/timestamp.
-->
<script lang="ts">
	import type { Component } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface TimelineItem {
		title: string;
		description?: string;
		timestamp?: string;
		icon?: Component;
	}

	interface Props extends Omit<HTMLAttributes<HTMLOListElement>, 'class'> {
		items: TimelineItem[];
		class?: string;
	}

	let { items, class: className, ...rest }: Props = $props();
</script>

<ol class={cn('space-y-8 border-l border-border pl-6', className)} {...rest}>
	{#each items as item, i (i)}
		<li class="relative">
			<span
				class="absolute -left-6 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-card"
				aria-hidden="true"
			>
				{#if item.icon}
					<item.icon class="size-3 text-muted-foreground" />
				{:else}
					<span class="size-2 rounded-full bg-primary"></span>
				{/if}
			</span>
			<p class="font-medium text-foreground">{item.title}</p>
			{#if item.description}
				<p class="text-sm text-muted-foreground">{item.description}</p>
			{/if}
			{#if item.timestamp}
				<p class="text-xs text-muted-foreground">{item.timestamp}</p>
			{/if}
		</li>
	{/each}
</ol>
