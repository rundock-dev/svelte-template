<!-- DialogHeader — stacks the title + description at the top of the panel. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		class?: string;
		children: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<div class={cn('flex flex-col gap-1.5 text-center sm:text-left', className)} {...rest}>
	{@render children()}
</div>
