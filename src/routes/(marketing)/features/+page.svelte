<!-- Features — full capability grid + closing CTA. -->
<script lang="ts">
	import { resolve } from '$app/paths';
	import Zap from '@lucide/svelte/icons/zap';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import Layers from '@lucide/svelte/icons/layers';
	import Globe from '@lucide/svelte/icons/globe';
	import Users from '@lucide/svelte/icons/users';
	import GitBranch from '@lucide/svelte/icons/git-branch';
	import Database from '@lucide/svelte/icons/database';
	import Webhook from '@lucide/svelte/icons/webhook';
	import Gauge from '@lucide/svelte/icons/gauge';
	import Seo from '$lib/components/Seo.svelte';
	import { buttonVariants } from '$lib/components/ui';
	import { Hero, FeatureGrid, CTASection } from '$lib/components/marketing';

	const features = [
		{
			icon: Zap,
			title: 'Real-time sync',
			description: 'Changes propagate to every teammate and device in milliseconds.'
		},
		{
			icon: ShieldCheck,
			title: 'Enterprise-grade security',
			description: 'SSO, audit logs, and role-based access come standard on every plan.'
		},
		{
			icon: Layers,
			title: 'Composable building blocks',
			description: 'Typed, accessible components you assemble instead of rebuild.'
		},
		{
			icon: Globe,
			title: 'Global edge network',
			description: 'Requests are served from the region closest to your customers.'
		},
		{
			icon: Users,
			title: 'Built for teams',
			description: 'Shared workspaces, comments, and approvals keep everyone aligned.'
		},
		{
			icon: GitBranch,
			title: 'Version history',
			description: 'Every change is tracked, diffable, and restorable in one click.'
		},
		{
			icon: Database,
			title: 'Structured data model',
			description: 'A typed schema layer keeps your data consistent as you scale.'
		},
		{
			icon: Webhook,
			title: 'Webhooks & integrations',
			description: 'Push events to Slack, email, or your own services as they happen.'
		},
		{
			icon: Gauge,
			title: 'Performance insights',
			description: 'Built-in dashboards surface latency and usage trends automatically.'
		}
	];
</script>

<Seo
	title="Features — Northwind"
	description="Everything Northwind ships with: real-time sync, security, integrations, and performance insights."
/>

<Hero
	eyebrow="Features"
	title="Everything you need, nothing you don't"
	subtitle="Northwind bundles the infrastructure and UI layer so your team can focus on the product."
/>

<FeatureGrid {features} />

<CTASection
	title="See it in your own workspace"
	description="Spin up a free workspace and explore every feature today."
>
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ variant: 'secondary', size: 'lg' })}>
			Get started free
		</a>
	{/snippet}
</CTASection>
