<script lang="ts">
	import '../app.css';
	import { ModeWatcher } from 'mode-watcher';
	import favicon from '$lib/assets/favicon.svg';
	import { Toaster } from '$lib/components/ui';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- ModeWatcher keeps the .dark class + system-preference sync in one place. -->
<ModeWatcher />
<!-- Single global toast outlet; fed by the toast store (see ui/Toast). -->
<Toaster />

{@render children()}
