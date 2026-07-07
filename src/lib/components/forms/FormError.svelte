<!--
  FormError — inline field error message. FormField renders this automatically
  once `error` is set; use directly for standalone messages.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class'> {
		class?: string;
		children: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<p role="alert" class={cn('text-sm text-destructive', className)} {...rest}>
	{@render children()}
</p>
