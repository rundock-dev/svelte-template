<!-- Root error boundary. Renders for any thrown error/redirect fallthrough. -->
<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { buttonVariants } from '$lib/components/ui';
	import { ErrorState } from '$lib/components/feedback';
</script>

<div class="grid min-h-svh place-items-center px-4">
	<div class="w-full max-w-md">
		<ErrorState
			title={`${page.status}`}
			description={page.error?.message ?? 'An unexpected error occurred.'}
		>
			{#snippet action()}
				<a href={resolve('/')} class={buttonVariants({ variant: 'outline' })}>Back to home</a>
			{/snippet}
		</ErrorState>
	</div>
</div>
