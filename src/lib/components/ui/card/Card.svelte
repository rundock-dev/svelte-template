<!--
  Card — the canonical COMPOUND component. A compound component is a set of small
  parts (Card + CardHeader + CardTitle + CardDescription + CardContent +
  CardFooter) that compose in markup and are re-exported together from index.ts.
  Copy this shape for Dialog, Tabs, Dropdown, Table, etc.
-->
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

<div
	class={cn('rounded-lg border border-border bg-card text-card-foreground shadow-sm', className)}
	{...rest}
>
	{@render children()}
</div>
