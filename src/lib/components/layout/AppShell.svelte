<!--
  AppShell — authenticated app frame: sticky topbar across the top, an optional
  sidebar column, and a full-width scrollable main. Pass already-composed
  <Topbar> / <Sidebar> instances into the snippets — AppShell only arranges
  them, it does not render its own header/aside.
    <AppShell>
      {#snippet topbar()}<Topbar>...</Topbar>{/snippet}
      {#snippet sidebar()}<Sidebar>...</Sidebar>{/snippet}
      <YourPageContent />
    </AppShell>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		class?: string;
		topbar?: Snippet;
		sidebar?: Snippet;
		children: Snippet;
	}

	let { class: className, topbar, sidebar, children, ...rest }: Props = $props();
</script>

<div class={cn('flex min-h-dvh flex-col', className)} {...rest}>
	{#if topbar}
		{@render topbar()}
	{/if}
	<div class="flex flex-1">
		{#if sidebar}
			{@render sidebar()}
		{/if}
		<main class="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
			{@render children()}
		</main>
	</div>
</div>
