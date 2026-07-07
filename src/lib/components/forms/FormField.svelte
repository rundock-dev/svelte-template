<!--
  FormField — accessible label + control + hint/error wiring. Wraps ANY control
  (Input, Textarea, Select…) via a children snippet that receives
  `{ id, describedBy, invalid }` to spread onto the control:

    <FormField label="Email" hint="We'll never share it." error={errors.email} required>
      {#snippet children({ id, describedBy, invalid })}
        <Input {id} aria-describedby={describedBy} {invalid} bind:value={email} />
      {/snippet}
    </FormField>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';
	import FormHint from './FormHint.svelte';
	import FormError from './FormError.svelte';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		label: string;
		/** Field name for the caller's own bookkeeping — set it on the control itself too. */
		name?: string;
		hint?: string;
		error?: string;
		required?: boolean;
		class?: string;
		children: Snippet<[{ id: string; describedBy: string | undefined; invalid: boolean }]>;
	}

	// ponytail: `name` isn't destructured — it flows through {...rest} onto the
	// wrapper for callers that want it as a marker; it does nothing functionally.
	let {
		label,
		hint,
		error,
		required = false,
		class: className,
		children,
		...rest
	}: Props = $props();

	const id = $props.id();
	const showHint = $derived(!!hint && !error);
	const showError = $derived(!!error);
	const hintId = $derived(showHint ? `${id}-hint` : undefined);
	const errorId = $derived(showError ? `${id}-error` : undefined);
	const describedBy = $derived([hintId, errorId].filter(Boolean).join(' ') || undefined);
	const invalid = $derived(!!error);
</script>

<div class={cn('space-y-2', className)} {...rest}>
	<label for={id} class="block text-sm font-medium leading-none">
		{label}
		{#if required}<span aria-hidden="true" class="ml-0.5 text-destructive">*</span>{/if}
	</label>
	{@render children({ id, describedBy, invalid })}
	{#if showHint}<FormHint id={hintId}>{hint}</FormHint>{/if}
	{#if showError}<FormError id={errorId}>{error}</FormError>{/if}
</div>
