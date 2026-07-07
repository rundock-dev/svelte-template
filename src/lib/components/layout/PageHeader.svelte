<!--
  PageHeader — page title block: heading + optional description, with optional
  right-aligned actions (buttons). Stacks on mobile, row on sm+.
    <PageHeader title="Projects" description="Manage your projects.">
      {#snippet actions()}<Button>New project</Button>{/snippet}
    </PageHeader>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		title: string;
		description?: string;
		/** Heading level — pick the one that fits the page outline (a11y). */
		level?: 1 | 2 | 3;
		actions?: Snippet;
		class?: string;
	}

	let { title, description, level = 1, actions, class: className, ...rest }: Props = $props();
</script>

<div
	class={cn('flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between', className)}
	{...rest}
>
	<div class="flex flex-col gap-1">
		<svelte:element this={`h${level}`} class="text-2xl font-semibold tracking-tight">
			{title}
		</svelte:element>
		{#if description}
			<p class="text-muted-foreground">{description}</p>
		{/if}
	</div>
	{#if actions}
		<div class="flex items-center gap-2">
			{@render actions()}
		</div>
	{/if}
</div>
