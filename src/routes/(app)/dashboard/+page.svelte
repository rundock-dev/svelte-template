<!-- Dashboard — KPI tiles, recent orders table, and an activity feed. -->
<script lang="ts">
	import DollarSign from '@lucide/svelte/icons/dollar-sign';
	import Users from '@lucide/svelte/icons/users';
	import ShoppingCart from '@lucide/svelte/icons/shopping-cart';
	import Activity from '@lucide/svelte/icons/activity';
	import Seo from '$lib/components/Seo.svelte';
	import { PageHeader, Grid } from '$lib/components/layout';
	import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '$lib/components/ui';
	import {
		MetricCard,
		DataTable,
		StatusBadge,
		ActivityFeed,
		type Status
	} from '$lib/components/data-display';

	interface Order {
		id: string;
		customer: string;
		date: string;
		status: Status;
		amount: string;
	}

	const orderColumns: Array<{
		key: keyof Order;
		header: string;
		align?: 'left' | 'right' | 'center';
	}> = [
		{ key: 'id', header: 'Order' },
		{ key: 'customer', header: 'Customer' },
		{ key: 'date', header: 'Date' },
		{ key: 'status', header: 'Status' },
		{ key: 'amount', header: 'Amount', align: 'right' }
	];

	const orders: Order[] = [
		{
			id: '#3210',
			customer: 'Ava Whitfield',
			date: 'Jul 5, 2026',
			status: 'success',
			amount: '$482.00'
		},
		{
			id: '#3209',
			customer: 'Marcus Lindqvist',
			date: 'Jul 5, 2026',
			status: 'pending',
			amount: '$129.50'
		},
		{
			id: '#3208',
			customer: 'Priya Natarajan',
			date: 'Jul 4, 2026',
			status: 'success',
			amount: '$74.20'
		},
		{
			id: '#3207',
			customer: 'Jonas Eklund',
			date: 'Jul 4, 2026',
			status: 'error',
			amount: '$998.00'
		},
		{
			id: '#3206',
			customer: 'Sofia Reyes',
			date: 'Jul 3, 2026',
			status: 'success',
			amount: '$212.75'
		},
		{
			id: '#3205',
			customer: 'Tomasz Kaczmarek',
			date: 'Jul 3, 2026',
			status: 'pending',
			amount: '$56.00'
		}
	];

	const activity = [
		{
			actor: 'Ava Whitfield',
			action: 'placed an order',
			target: '#3210',
			timestamp: '2 minutes ago'
		},
		{
			actor: 'System',
			action: 'flagged a failed payment on',
			target: '#3207',
			timestamp: '38 minutes ago'
		},
		{
			actor: 'Marcus Lindqvist',
			action: 'updated the shipping address for',
			target: '#3209',
			timestamp: '1 hour ago'
		},
		{
			actor: 'Priya Natarajan',
			action: 'requested a refund for',
			target: '#3204',
			timestamp: '3 hours ago'
		},
		{
			actor: 'System',
			action: 'restocked inventory for',
			target: 'Trail Runner Jacket',
			timestamp: 'Yesterday'
		}
	];
</script>

<Seo
	title="Dashboard — Northwind"
	description="Overview of revenue, orders, and account activity."
	noindex
/>

<PageHeader title="Dashboard" description="Overview of orders, revenue, and recent activity." />

<Grid cols={4} class="mt-8">
	<MetricCard
		label="Revenue"
		value="$48,231"
		delta={{ value: '+12.4% vs last month', trend: 'up' }}
		icon={DollarSign}
	/>
	<MetricCard
		label="Active users"
		value="2,845"
		delta={{ value: '+3.1% vs last month', trend: 'up' }}
		icon={Users}
	/>
	<MetricCard
		label="Orders"
		value="1,204"
		delta={{ value: '-2.3% vs last month', trend: 'down' }}
		icon={ShoppingCart}
	/>
	<MetricCard
		label="Churn rate"
		value="1.8%"
		delta={{ value: 'No change', trend: 'neutral' }}
		icon={Activity}
	/>
</Grid>

<div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
	<Card class="lg:col-span-2">
		<CardHeader>
			<CardTitle level={2}>Recent orders</CardTitle>
			<CardDescription>Your 6 most recent orders across all channels.</CardDescription>
		</CardHeader>
		<CardContent>
			<DataTable columns={orderColumns} rows={orders}>
				{#snippet cell({ row, column })}
					{#if column.key === 'status'}
						<StatusBadge status={row.status} />
					{:else}
						{String(row[column.key])}
					{/if}
				{/snippet}
			</DataTable>
		</CardContent>
	</Card>

	<Card>
		<CardHeader>
			<CardTitle level={2}>Recent activity</CardTitle>
		</CardHeader>
		<CardContent>
			<ActivityFeed items={activity} />
		</CardContent>
	</Card>
</div>
