<!--
  Badge — small pill label for status/counts. Non-interactive by default; wrap it
  in a <button> or <a> if it needs to be clickable. Copy Button's tv() approach.
-->
<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const badgeVariants = tv({
		base: 'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
		variants: {
			variant: {
				default: 'border border-transparent bg-primary text-primary-foreground',
				secondary: 'border border-transparent bg-secondary text-secondary-foreground',
				outline: 'border border-border text-foreground',
				success: 'border border-success/30 bg-success/15 text-success',
				warning: 'border border-warning/30 bg-warning/15 text-warning',
				destructive: 'border border-destructive/30 bg-destructive/15 text-destructive',
				info: 'border border-info/30 bg-info/15 text-info'
			}
		},
		defaultVariants: { variant: 'default' }
	});

	export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLSpanElement>, 'class'> {
		variant?: BadgeVariant;
		class?: string;
		children: Snippet;
	}

	let { variant = 'default', class: className, children, ...rest }: Props = $props();
</script>

<span class={cn(badgeVariants({ variant }), className)} {...rest}>
	{@render children()}
</span>
