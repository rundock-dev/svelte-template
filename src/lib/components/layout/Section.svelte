<!--
  Section — vertical page section with consistent block spacing. Renders a
  <section>; nest inside Container for a width constraint.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class'> {
		class?: string;
		children: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<section class={cn('py-12 sm:py-16 lg:py-20', className)} {...rest}>
	{@render children()}
</section>
