<!--
  Button — the canonical primitive. Copy this file's shape when building any new
  component: variants via `tv()`, semantic tokens only, typed props, accessible
  states (disabled / loading), and a merged `class` escape hatch.

  Rules it demonstrates (docs/ui/COMPONENT_RULES.md):
   • no raw colours — every colour is a semantic token utility
   • no business logic, no fetch — a primitive only renders + emits events
   • loading keeps the label, shows a spinner, and sets aria-busy

  Want a link that looks like a button? Apply the exported `buttonVariants` to an
  anchor instead of nesting one here:
    <a href="/pricing" class={buttonVariants({ variant: 'outline' })}>Pricing</a>
-->
<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const buttonVariants = tv({
		base: 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors duration-base ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-busy:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
		variants: {
			variant: {
				primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
				secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
				outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
				ghost: 'hover:bg-accent hover:text-accent-foreground',
				destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
				link: 'text-primary underline-offset-4 hover:underline'
			},
			size: {
				sm: 'h-8 px-3 text-xs',
				md: 'h-10 px-4 py-2',
				lg: 'h-11 px-6 text-base',
				icon: 'size-10'
			}
		},
		defaultVariants: { variant: 'primary', size: 'md' }
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import LoaderCircle from '@lucide/svelte/icons/loader-circle';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLButtonAttributes, 'class'> {
		variant?: ButtonVariant;
		size?: ButtonSize;
		/** Show a spinner, block interaction, set aria-busy. */
		loading?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		loading = false,
		type = 'button',
		disabled = false,
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

<button
	{type}
	class={cn(buttonVariants({ variant, size }), className)}
	disabled={disabled || loading}
	aria-busy={loading || undefined}
	{...rest}
>
	{#if loading}<LoaderCircle class="animate-spin" aria-hidden="true" />{/if}
	{@render children()}
</button>
