<!--
  Sidebar — app side nav. Hidden on mobile, a fixed-width column on lg+. Nav
  items are caller-provided <a> elements — style them with e.g.
    class="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent
      hover:text-accent-foreground data-[active=true]:bg-accent"
  Do NOT hardcode routes here — this component only lays out what it's given.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class'> {
		class?: string;
		header?: Snippet;
		children: Snippet;
		footer?: Snippet;
	}

	let { class: className, header, children, footer, ...rest }: Props = $props();
</script>

<aside
	class={cn(
		'hidden w-64 shrink-0 flex-col border-r border-border bg-background lg:flex',
		className
	)}
	{...rest}
>
	{#if header}
		<div class="shrink-0 border-b border-border p-4">
			{@render header()}
		</div>
	{/if}
	<nav class="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
		{@render children()}
	</nav>
	{#if footer}
		<div class="shrink-0 border-t border-border p-4">
			{@render footer()}
		</div>
	{/if}
</aside>
