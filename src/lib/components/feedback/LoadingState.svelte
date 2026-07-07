<!--
  LoadingState — centred spinner for a pending section or page.

    <LoadingState label="Loading projects…" />
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import LoaderCircle from '@lucide/svelte/icons/loader-circle';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		label?: string;
		class?: string;
	}

	let { label = 'Loading…', class: className, ...rest }: Props = $props();
</script>

<div
	role="status"
	aria-live="polite"
	class={cn('flex flex-col items-center gap-2 py-12 text-center', className)}
	{...rest}
>
	<LoaderCircle class="size-6 animate-spin text-muted-foreground" aria-hidden="true" />
	<p class="text-sm text-muted-foreground">{label}</p>
</div>
