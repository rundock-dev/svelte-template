<!--
  StatusBadge — small pill with a leading coloured dot. The text label is what
  carries the meaning (screen readers, colour blindness) — colour is only a
  reinforcing cue, never the sole signal.
-->
<script lang="ts" module>
	export type Status = 'online' | 'offline' | 'pending' | 'error' | 'success' | 'warning';
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLSpanElement>, 'class'> {
		status: Status;
		/** Defaults to the status itself. */
		label?: string;
		class?: string;
	}

	let { status, label, class: className, ...rest }: Props = $props();

	const dotColor: Record<Status, string> = {
		online: 'bg-success',
		success: 'bg-success',
		pending: 'bg-warning',
		warning: 'bg-warning',
		error: 'bg-destructive',
		offline: 'bg-muted-foreground'
	};
</script>

<span
	class={cn(
		'inline-flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-xs font-medium text-foreground',
		className
	)}
	{...rest}
>
	<span class={cn('size-2 rounded-full', dotColor[status])} aria-hidden="true"></span>
	{label ?? status}
</span>
