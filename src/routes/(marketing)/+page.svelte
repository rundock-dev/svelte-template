<!-- Home — marketing landing page composed from marketing + ui sections. -->
<script lang="ts">
	import { resolve } from '$app/paths';
	import Zap from '@lucide/svelte/icons/zap';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import Layers from '@lucide/svelte/icons/layers';
	import Rocket from '@lucide/svelte/icons/rocket';
	import Globe from '@lucide/svelte/icons/globe';
	import Users from '@lucide/svelte/icons/users';
	import Seo from '$lib/components/Seo.svelte';
	import { buttonVariants } from '$lib/components/ui';
	import {
		Hero,
		LogoCloud,
		FeatureGrid,
		TestimonialSection,
		CTASection
	} from '$lib/components/marketing';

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
			icon: Rocket,
			title: 'Deploy in minutes',
			description: 'Go from a fresh workspace to a production release the same day.'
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
		}
	];

	const logos = [
		{ name: 'Acme Corp' },
		{ name: 'Globex' },
		{ name: 'Initech' },
		{ name: 'Umbrella' },
		{ name: 'Soylent' }
	];

	const testimonials = [
		{
			quote:
				'Northwind cut our release cycle from weeks to days. The component system alone paid for itself.',
			author: 'Ava Whitfield',
			role: 'VP Engineering, Acme Corp'
		},
		{
			quote:
				'We moved three internal tools onto Northwind in a quarter. Support has been excellent.',
			author: 'Marcus Lindqvist',
			role: 'Head of Product, Globex'
		},
		{
			quote: 'The accessibility defaults meant we passed our audit on the first try.',
			author: 'Priya Natarajan',
			role: 'Design Systems Lead, Initech'
		}
	];
</script>

<Seo
	title="Northwind — Ship products, not boilerplate"
	description="Northwind gives your team a typed, accessible component system so you can compose pages instead of building them from scratch."
/>

<Hero
	eyebrow="Now in public beta"
	title="Ship products, not boilerplate"
	subtitle="Northwind gives your team a typed, accessible component system so you can compose pages instead of building them from scratch."
>
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ size: 'lg' })}>Get started</a>
		<a href={resolve('/pricing')} class={buttonVariants({ variant: 'outline', size: 'lg' })}>
			View pricing
		</a>
	{/snippet}
</Hero>

<LogoCloud title="Trusted by teams at" {logos} />

<FeatureGrid {features} />

<TestimonialSection title="Loved by teams shipping fast" {testimonials} />

<CTASection
	title="Ready to get started?"
	description="Join the teams building faster with Northwind."
>
	{#snippet actions()}
		<a href={resolve('/signup')} class={buttonVariants({ variant: 'secondary', size: 'lg' })}>
			Create your account
		</a>
	{/snippet}
</CTASection>
