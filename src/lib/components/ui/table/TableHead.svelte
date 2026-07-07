<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLThAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLThAttributes, 'class'> {
		class?: string;
		children: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<th class={cn('h-10 px-2 text-left font-medium text-muted-foreground', className)} {...rest}>
	{@render children()}
</th>
