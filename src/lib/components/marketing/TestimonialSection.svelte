<!--
  TestimonialSection — responsive grid of quote cards using proper
  figure/blockquote/figcaption semantics. Avatar falls back to initials when
  no `avatar` image is given.
  Usage: <TestimonialSection testimonials={[{ quote: '...', author: 'Ada' }]} />
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';
	import { Card } from '$lib/components/ui';

	interface Testimonial {
		quote: string;
		author: string;
		role?: string;
		avatar?: string;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		testimonials: Testimonial[];
		title?: string;
		class?: string;
	}

	let { testimonials, title, class: className, ...rest }: Props = $props();

	function initials(name: string): string {
		return name
			.split(' ')
			.map((part) => part[0])
			.join('')
			.slice(0, 2)
			.toUpperCase();
	}
</script>

<div class={cn('mx-auto max-w-content px-4 py-16', className)} {...rest}>
	{#if title}
		<h2 class="mb-10 text-center text-3xl font-bold tracking-tight">{title}</h2>
	{/if}
	<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
		{#each testimonials as testimonial (testimonial.author)}
			<Card class="p-6">
				<figure class="flex h-full flex-col gap-4">
					<blockquote class="flex-1 text-sm text-foreground">"{testimonial.quote}"</blockquote>
					<figcaption class="flex items-center gap-3">
						{#if testimonial.avatar}
							<img
								src={testimonial.avatar}
								alt=""
								class="size-10 shrink-0 rounded-full object-cover"
							/>
						{:else}
							<span
								class="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground"
								aria-hidden="true"
							>
								{initials(testimonial.author)}
							</span>
						{/if}
						<div class="text-sm">
							<p class="font-semibold">{testimonial.author}</p>
							{#if testimonial.role}
								<p class="text-muted-foreground">{testimonial.role}</p>
							{/if}
						</div>
					</figcaption>
				</figure>
			</Card>
		{/each}
	</div>
</div>
