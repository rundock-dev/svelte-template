<!--
  Toast — a single notification. Auto-dismisses after `duration` (unless 0 or the
  user prefers reduced motion is irrelevant here — it's a timer, not animation).
  Destructive/error toasts use role="alert" (assertive); the rest use role="status".
-->
<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import CheckCircle from '@lucide/svelte/icons/circle-check';
	import AlertTriangle from '@lucide/svelte/icons/triangle-alert';
	import Info from '@lucide/svelte/icons/info';
	import CircleAlert from '@lucide/svelte/icons/circle-alert';
	import { onMount } from 'svelte';
	import { cn } from '$lib/utils/cn';
	import { dismissToast, type ToastItem } from './toast.svelte';

	let { item }: { item: ToastItem } = $props();

	const styles: Record<ToastItem['variant'], string> = {
		default: 'border-border bg-popover text-popover-foreground',
		success: 'border-success/40 bg-success/10 text-foreground',
		error: 'border-destructive/40 bg-destructive/10 text-foreground',
		warning: 'border-warning/40 bg-warning/10 text-foreground',
		info: 'border-info/40 bg-info/10 text-foreground'
	};
	const icons = {
		default: Info,
		success: CheckCircle,
		error: CircleAlert,
		warning: AlertTriangle,
		info: Info
	};
	const iconColour: Record<ToastItem['variant'], string> = {
		default: 'text-muted-foreground',
		success: 'text-success',
		error: 'text-destructive',
		warning: 'text-warning',
		info: 'text-info'
	};

	const Icon = $derived(icons[item.variant]);

	onMount(() => {
		if (item.duration <= 0) return;
		const timer = setTimeout(() => dismissToast(item.id), item.duration);
		return () => clearTimeout(timer);
	});
</script>

<div
	role={item.variant === 'error' ? 'alert' : 'status'}
	aria-live={item.variant === 'error' ? 'assertive' : 'polite'}
	class={cn(
		'pointer-events-auto flex w-full items-start gap-3 rounded-lg border p-4 shadow-lg',
		styles[item.variant]
	)}
>
	<Icon class={cn('mt-0.5 size-5 shrink-0', iconColour[item.variant])} aria-hidden="true" />
	<div class="flex-1 space-y-1">
		<p class="text-sm font-medium">{item.title}</p>
		{#if item.description}
			<p class="text-sm text-muted-foreground">{item.description}</p>
		{/if}
	</div>
	<button
		type="button"
		class="rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
		onclick={() => dismissToast(item.id)}
		aria-label="Dismiss notification"
	>
		<X class="size-4" aria-hidden="true" />
	</button>
</div>
