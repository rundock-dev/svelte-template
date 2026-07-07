<!--
  ActivityFeed — list of user activity rows: avatar, "actor action target",
  muted timestamp. `timestamp` is rendered as given — pass an already-formatted
  relative string, or format it yourself with `formatRelativeTime` ($lib/utils)
  before handing it in.
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface ActivityItem {
		actor: string;
		action: string;
		target?: string;
		timestamp: string;
		avatar?: string;
	}

	interface Props extends Omit<HTMLAttributes<HTMLUListElement>, 'class'> {
		items: ActivityItem[];
		class?: string;
	}

	let { items, class: className, ...rest }: Props = $props();

	function initials(name: string): string {
		return name
			.split(' ')
			.filter(Boolean)
			.slice(0, 2)
			.map((part) => part.charAt(0).toUpperCase())
			.join('');
	}
</script>

<ul class={cn('flex flex-col gap-4', className)} {...rest}>
	{#each items as item, i (i)}
		<li class="flex items-start gap-3">
			{#if item.avatar}
				<img src={item.avatar} alt="" class="size-8 shrink-0 rounded-full object-cover" />
			{:else}
				<span
					class="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-medium text-accent-foreground"
					aria-hidden="true"
				>
					{initials(item.actor)}
				</span>
			{/if}
			<div class="flex flex-col">
				<p class="text-sm text-foreground">
					<span class="font-semibold">{item.actor}</span>
					{item.action}
					{#if item.target}
						<span class="font-medium">{item.target}</span>
					{/if}
				</p>
				<time class="text-xs text-muted-foreground">{item.timestamp}</time>
			</div>
		</li>
	{/each}
</ul>
