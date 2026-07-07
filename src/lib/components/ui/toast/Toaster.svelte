<!--
  Toaster — the single global outlet, mounted once in the root +layout.svelte.
  Fixed to a corner, above everything (z-toast), non-blocking (pointer-events
  pass through the container; individual toasts re-enable them).
-->
<script lang="ts">
	import Toast from './Toast.svelte';
	import { toasts } from './toast.svelte';
</script>

<div
	class="pointer-events-none fixed inset-x-0 bottom-0 z-toast flex flex-col items-center gap-2 p-4 sm:inset-x-auto sm:right-0 sm:max-w-sm"
	role="region"
	aria-label="Notifications"
>
	{#each toasts as item (item.id)}
		<Toast {item} />
	{/each}
</div>
