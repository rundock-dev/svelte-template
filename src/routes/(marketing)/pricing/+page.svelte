<!-- Pricing — tiered plans + FAQ. -->
<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import { Hero, PricingSection, FAQSection } from '$lib/components/marketing';

	const tiers = [
		{
			name: 'Starter',
			price: '$19',
			period: 'mo',
			description: 'For solo builders getting off the ground.',
			features: ['Up to 3 projects', '1 workspace', 'Community support', '10k API requests/mo'],
			ctaLabel: 'Start free trial',
			ctaHref: resolve('/signup')
		},
		{
			name: 'Growth',
			price: '$49',
			period: 'mo',
			description: 'For teams shipping every week.',
			features: [
				'Unlimited projects',
				'5 workspaces',
				'Priority support',
				'250k API requests/mo',
				'SSO'
			],
			ctaLabel: 'Start free trial',
			ctaHref: resolve('/signup'),
			featured: true
		},
		{
			name: 'Scale',
			price: '$99',
			period: 'mo',
			description: 'For organisations with dedicated needs.',
			features: [
				'Unlimited everything',
				'Unlimited workspaces',
				'Dedicated support',
				'Unlimited API requests',
				'SSO + audit logs'
			],
			ctaLabel: 'Start free trial',
			ctaHref: resolve('/signup')
		}
	];

	const faqs = [
		{
			question: 'Can I change plans later?',
			answer:
				'Yes — upgrade or downgrade at any time from your billing settings. Changes are prorated.'
		},
		{
			question: 'Is there a free trial?',
			answer: 'Every plan includes a 14-day free trial. No credit card required to get started.'
		},
		{
			question: 'What payment methods do you accept?',
			answer:
				'We accept all major credit cards and can invoice Scale customers on annual contracts.'
		},
		{
			question: 'Do you offer discounts for annual billing?',
			answer: 'Yes — paying annually saves roughly two months compared to the monthly price.'
		},
		{
			question: 'What happens if I exceed my API limit?',
			answer: "We'll notify you before you hit your limit and never drop requests without warning."
		}
	];
</script>

<Seo
	title="Pricing — Northwind"
	description="Simple, transparent pricing for teams of any size. Start free, upgrade when you're ready."
/>

<Hero
	eyebrow="Pricing"
	title="Simple, transparent pricing"
	subtitle="Choose the plan that fits your team today — every plan scales with you."
/>

<PricingSection {tiers} />

<FAQSection title="Frequently asked questions" items={faqs} />
