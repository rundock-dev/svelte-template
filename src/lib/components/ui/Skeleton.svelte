<!--
  Skeleton — pulsing placeholder block for loading states. Caller controls size
  via class (e.g. class="h-4 w-32", or "size-10 rounded-full" for an avatar).
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<div class={cn('animate-pulse rounded-md bg-muted', className)} aria-hidden="true" {...rest}></div>
