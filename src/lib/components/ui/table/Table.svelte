<!--
  Table — compound primitive for tabular data. Wrap <Table> around <TableHeader>/
  <TableBody> and use <TableRow>/<TableHead>/<TableCell> inside. The wrapper div
  scrolls horizontally so the page itself never does. Copy card/ for the shape.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLTableAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLTableAttributes, 'class'> {
		class?: string;
		children: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<div class="w-full overflow-x-auto">
	<table class={cn('w-full text-sm', className)} {...rest}>
		{@render children()}
	</table>
</div>
