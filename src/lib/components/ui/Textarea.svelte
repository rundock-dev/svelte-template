<!--
  Textarea — multi-line text input primitive. Binds via `bind:value`. Renders
  ONLY the control; label/hint/error wiring is FormField's job (see Input.svelte).
-->
<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLTextareaAttributes, 'class'> {
		/** Two-way bound value. */
		value?: string | null;
		/** Visual + aria error state. Prefer passing this from FormField. */
		invalid?: boolean;
		class?: string;
	}

	let { value = $bindable(), invalid = false, class: className, ...rest }: Props = $props();
</script>

<textarea
	bind:value
	aria-invalid={invalid || undefined}
	class={cn(
		'flex min-h-20 w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs transition-colors',
		'placeholder:text-muted-foreground',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:cursor-not-allowed disabled:opacity-50',
		'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
		className
	)}
	{...rest}></textarea>
