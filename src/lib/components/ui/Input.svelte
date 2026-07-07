<!--
  Input — text-like input primitive. Binds via `bind:value`. It renders ONLY the
  control; label/hint/error wiring is the job of forms/FormField (which passes
  `id`, `aria-invalid`, and `aria-describedby` down). See docs/architecture/FORMS_STANDARD.md.
-->
<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLInputAttributes, 'class'> {
		/** Two-way bound value. */
		value?: string | number | null;
		/** Visual + aria error state. Prefer passing this from FormField. */
		invalid?: boolean;
		class?: string;
	}

	let { value = $bindable(), invalid = false, class: className, ...rest }: Props = $props();
</script>

<input
	bind:value
	aria-invalid={invalid || undefined}
	class={cn(
		'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs transition-colors',
		'placeholder:text-muted-foreground',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:cursor-not-allowed disabled:opacity-50',
		'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
		className
	)}
	{...rest}
/>
