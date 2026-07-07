<!--
  Stack — flex stack for arranging children with consistent gap/alignment.
  Defaults to a vertical (column) stack.
    <Stack direction="row" gap="sm" align="center">...</Stack>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	const directions = { row: 'flex-row', col: 'flex-col' } as const;
	const gaps = { sm: 'gap-2', md: 'gap-4', lg: 'gap-8' } as const;
	const aligns = {
		start: 'items-start',
		center: 'items-center',
		end: 'items-end',
		stretch: 'items-stretch',
		baseline: 'items-baseline'
	} as const;
	const justifies = {
		start: 'justify-start',
		center: 'justify-center',
		end: 'justify-end',
		between: 'justify-between',
		around: 'justify-around',
		evenly: 'justify-evenly'
	} as const;

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		direction?: keyof typeof directions;
		gap?: keyof typeof gaps;
		align?: keyof typeof aligns;
		justify?: keyof typeof justifies;
		class?: string;
		children: Snippet;
	}

	let {
		direction = 'col',
		gap = 'md',
		align,
		justify,
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

<div
	class={cn(
		'flex',
		directions[direction],
		gaps[gap],
		align && aligns[align],
		justify && justifies[justify],
		className
	)}
	{...rest}
>
	{@render children()}
</div>
