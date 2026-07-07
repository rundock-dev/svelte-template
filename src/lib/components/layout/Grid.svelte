<!--
  Grid — responsive grid: 1 column on mobile, scaling up to `cols` columns at lg.
    <Grid cols={3} gap="lg">...</Grid>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	const colsMap = {
		1: 'grid-cols-1',
		2: 'grid-cols-1 sm:grid-cols-2',
		3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
		4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
	} as const;
	const gaps = { sm: 'gap-2', md: 'gap-4', lg: 'gap-8' } as const;

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		cols?: keyof typeof colsMap;
		gap?: keyof typeof gaps;
		class?: string;
		children: Snippet;
	}

	let { cols = 3, gap = 'md', class: className, children, ...rest }: Props = $props();
</script>

<div class={cn('grid', colsMap[cols], gaps[gap], className)} {...rest}>
	{@render children()}
</div>
