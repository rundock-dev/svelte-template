<!--
  Alert — inline status banner. role="alert" so assistive tech announces it.
  Pass `icon` as a snippet for a leading icon (tinted to match the variant via
  currentColor), `title` for a short heading, and children for the description.
  Colour formula matches toast/Toast.svelte: border-{x}/40 bg-{x}/10.
-->
<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const alertVariants = tv({
		base: 'relative flex w-full gap-3 rounded-lg border p-4',
		variants: {
			variant: {
				default: 'border-border bg-popover text-popover-foreground',
				success: 'border-success/40 bg-success/10 text-foreground',
				warning: 'border-warning/40 bg-warning/10 text-foreground',
				destructive: 'border-destructive/40 bg-destructive/10 text-foreground',
				info: 'border-info/40 bg-info/10 text-foreground'
			}
		},
		defaultVariants: { variant: 'default' }
	});

	export type AlertVariant = VariantProps<typeof alertVariants>['variant'];

	const iconColor: Record<'default' | 'success' | 'warning' | 'destructive' | 'info', string> = {
		default: 'text-muted-foreground',
		success: 'text-success',
		warning: 'text-warning',
		destructive: 'text-destructive',
		info: 'text-info'
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		variant?: AlertVariant;
		/** Short heading rendered above the description. */
		title?: string;
		/** Leading icon — tint it via currentColor, this wrapper colours the container. */
		icon?: Snippet;
		class?: string;
		children: Snippet;
	}

	let { variant = 'default', title, icon, class: className, children, ...rest }: Props = $props();
</script>

<div role="alert" class={cn(alertVariants({ variant }), className)} {...rest}>
	{#if icon}
		<div class={cn('shrink-0 [&>svg]:size-5', iconColor[variant ?? 'default'])} aria-hidden="true">
			{@render icon()}
		</div>
	{/if}
	<div class="flex-1 space-y-1">
		{#if title}<p class="text-sm font-medium leading-none">{title}</p>{/if}
		<div class="text-sm text-muted-foreground [&_p]:leading-relaxed">
			{@render children()}
		</div>
	</div>
</div>
