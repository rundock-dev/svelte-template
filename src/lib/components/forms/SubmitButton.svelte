<!--
  SubmitButton — Button primitive pinned to type="submit" for form actions.
  Forwards `loading` to Button (spinner + aria-busy). Caller supplies the label:

    <SubmitButton {loading}>Save changes</SubmitButton>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { Button } from '$lib/components/ui';

	interface Props extends Omit<HTMLButtonAttributes, 'class' | 'type'> {
		loading?: boolean;
		class?: string;
		children: Snippet;
	}

	let { loading = false, class: className, children, ...rest }: Props = $props();
</script>

<Button type="submit" {loading} class={className} {...rest}>
	{@render children()}
</Button>
