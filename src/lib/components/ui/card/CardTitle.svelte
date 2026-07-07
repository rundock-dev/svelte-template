<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLHeadingElement>, 'class'> {
		/** Heading level — pick the one that fits the page outline (a11y). Use 1
		 * only when the card is the page's primary content (e.g. an auth card). */
		level?: 1 | 2 | 3 | 4;
		class?: string;
		children: Snippet;
	}

	let { level = 3, class: className, children, ...rest }: Props = $props();
</script>

<svelte:element
	this={`h${level}`}
	class={cn('text-lg font-semibold leading-none tracking-tight', className)}
	{...rest}
>
	{@render children()}
</svelte:element>
