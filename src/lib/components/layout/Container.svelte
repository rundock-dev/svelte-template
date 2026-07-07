<!--
  Container — centred max-width wrapper for page content. Wrap page sections in
  this to constrain width and apply consistent horizontal padding.
    <Container size="content"><Section>...</Section></Container>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	const sizes = {
		prose: 'max-w-prose',
		content: 'max-w-content',
		wide: 'max-w-wide'
	} as const;

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		size?: keyof typeof sizes;
		class?: string;
		children: Snippet;
	}

	let { size = 'content', class: className, children, ...rest }: Props = $props();
</script>

<div class={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', sizes[size], className)} {...rest}>
	{@render children()}
</div>
