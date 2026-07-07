<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLTableRowElement>, 'class'> {
		class?: string;
		children: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<tr
	class={cn(
		'border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted',
		className
	)}
	{...rest}
>
	{@render children()}
</tr>
