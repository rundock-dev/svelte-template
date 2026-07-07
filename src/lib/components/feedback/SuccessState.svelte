<!--
  SuccessState — centred confirmation placeholder, e.g. after a completed action.

    <SuccessState title="Payment received" description="Your receipt has been emailed.">
      {#snippet action()}<Button onclick={onContinue}>Continue</Button>{/snippet}
    </SuccessState>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		title: string;
		description?: string;
		action?: Snippet;
		class?: string;
	}

	let { title, description, action, class: className, ...rest }: Props = $props();
</script>

<div class={cn('flex flex-col items-center gap-2 py-12 text-center', className)} {...rest}>
	<div
		class="mb-2 flex size-12 items-center justify-center rounded-full bg-success/10 text-success"
	>
		<CircleCheck class="size-6" aria-hidden="true" />
	</div>
	<h3 class="text-lg font-semibold">{title}</h3>
	{#if description}<p class="text-sm text-muted-foreground">{description}</p>{/if}
	{#if action}<div class="mt-4">{@render action()}</div>{/if}
</div>
