<!--
  EmptyState — centred "nothing here yet" placeholder: icon, title, description,
  optional action (e.g. a Button to create the first item).

    <EmptyState title="No projects yet" description="Create your first one to get started." icon={FolderPlus}>
      {#snippet action()}<Button onclick={create}>New project</Button>{/snippet}
    </EmptyState>
-->
<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		title: string;
		description?: string;
		icon?: Component;
		action?: Snippet;
		class?: string;
	}

	let { title, description, icon: Icon, action, class: className, ...rest }: Props = $props();
</script>

<div class={cn('flex flex-col items-center gap-2 py-12 text-center', className)} {...rest}>
	{#if Icon}
		<div
			class="mb-2 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground"
		>
			<Icon />
		</div>
	{/if}
	<h3 class="text-lg font-semibold">{title}</h3>
	{#if description}<p class="text-sm text-muted-foreground">{description}</p>{/if}
	{#if action}<div class="mt-4">{@render action()}</div>{/if}
</div>
