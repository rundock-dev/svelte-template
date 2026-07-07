<!-- (auth) group — centred single-column layout for login/signup/reset. -->
<script lang="ts">
	import { resolve } from '$app/paths';

	let { children }: { children: import('svelte').Snippet } = $props();
</script>

<div class="grid min-h-svh place-items-center px-4 py-12">
	<div class="w-full max-w-sm">
		<a href={resolve('/')} class="mb-8 flex items-center justify-center text-lg font-semibold">
			Northwind
		</a>
		{@render children()}
	</div>
</div>
