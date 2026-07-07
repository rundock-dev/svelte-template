<!--
  ErrorState — centred failure placeholder with an optional retry action.

    <ErrorState description="Could not load projects.">
      {#snippet action()}<Button onclick={retry}>Try again</Button>{/snippet}
    </ErrorState>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import CircleAlert from '@lucide/svelte/icons/circle-alert';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		title?: string;
		description?: string;
		action?: Snippet;
		class?: string;
	}

	let {
		title = 'Something went wrong',
		description,
		action,
		class: className,
		...rest
	}: Props = $props();
</script>

<div
	role="alert"
	class={cn('flex flex-col items-center gap-2 py-12 text-center', className)}
	{...rest}
>
	<div
		class="mb-2 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive"
	>
		<CircleAlert class="size-6" aria-hidden="true" />
	</div>
	<h3 class="text-lg font-semibold">{title}</h3>
	{#if description}<p class="text-sm text-muted-foreground">{description}</p>{/if}
	{#if action}<div class="mt-4">{@render action()}</div>{/if}
</div>
