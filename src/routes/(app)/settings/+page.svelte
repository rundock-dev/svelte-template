<!-- Settings — Profile / Notifications / Billing tabs. Demo forms only, no server actions. -->
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { PageHeader } from '$lib/components/layout';
	import {
		Tabs,
		TabsList,
		TabsTrigger,
		TabsContent,
		Card,
		CardHeader,
		CardTitle,
		CardDescription,
		CardContent,
		Input,
		Textarea,
		Switch,
		Button,
		Badge,
		toast
	} from '$lib/components/ui';
	import { FormField, SubmitButton } from '$lib/components/forms';

	let name = $state('Ava Whitfield');
	let email = $state('ava@northwind.example');
	let bio = $state('Operations lead at Northwind.');

	let emailNotifications = $state(true);
	let pushNotifications = $state(false);
	let productEmails = $state(false);

	function handleProfileSubmit(event: SubmitEvent) {
		event.preventDefault();
		toast.success('Profile updated', { description: 'Your changes have been saved.' });
	}
</script>

<Seo
	title="Settings — Northwind"
	description="Manage your Northwind profile, notifications, and billing."
	noindex
/>

<PageHeader title="Settings" description="Manage your profile, notifications, and billing." />

<Tabs value="profile" class="mt-8">
	<TabsList>
		<TabsTrigger value="profile">Profile</TabsTrigger>
		<TabsTrigger value="notifications">Notifications</TabsTrigger>
		<TabsTrigger value="billing">Billing</TabsTrigger>
	</TabsList>

	<TabsContent value="profile">
		<Card class="mt-6 max-w-2xl">
			<CardHeader>
				<CardTitle level={2}>Profile</CardTitle>
				<CardDescription>This information may be shown to your team.</CardDescription>
			</CardHeader>
			<CardContent>
				<form class="flex flex-col gap-6" onsubmit={handleProfileSubmit}>
					<FormField label="Full name" required>
						{#snippet children({ id, describedBy, invalid })}
							<Input {id} aria-describedby={describedBy} {invalid} bind:value={name} required />
						{/snippet}
					</FormField>
					<FormField label="Email" hint="We'll only use this to contact you about your account.">
						{#snippet children({ id, describedBy, invalid })}
							<Input
								{id}
								type="email"
								aria-describedby={describedBy}
								{invalid}
								bind:value={email}
							/>
						{/snippet}
					</FormField>
					<FormField label="Bio" hint="A short description shown on your team profile.">
						{#snippet children({ id, describedBy, invalid })}
							<Textarea {id} aria-describedby={describedBy} {invalid} bind:value={bio} rows={4} />
						{/snippet}
					</FormField>
					<SubmitButton class="self-start">Save changes</SubmitButton>
				</form>
			</CardContent>
		</Card>
	</TabsContent>

	<TabsContent value="notifications">
		<Card class="mt-6 max-w-2xl">
			<CardHeader>
				<CardTitle level={2}>Notifications</CardTitle>
				<CardDescription>Choose what you want to hear about.</CardDescription>
			</CardHeader>
			<CardContent class="flex flex-col gap-6">
				<div class="flex items-center justify-between gap-4">
					<div>
						<p class="text-sm font-medium">Email notifications</p>
						<p class="text-sm text-muted-foreground">Order updates and account activity.</p>
					</div>
					<Switch bind:checked={emailNotifications} aria-label="Email notifications" />
				</div>
				<div class="flex items-center justify-between gap-4">
					<div>
						<p class="text-sm font-medium">Push notifications</p>
						<p class="text-sm text-muted-foreground">Real-time alerts on your devices.</p>
					</div>
					<Switch bind:checked={pushNotifications} aria-label="Push notifications" />
				</div>
				<div class="flex items-center justify-between gap-4">
					<div>
						<p class="text-sm font-medium">Product emails</p>
						<p class="text-sm text-muted-foreground">Occasional tips and new features.</p>
					</div>
					<Switch bind:checked={productEmails} aria-label="Product emails" />
				</div>
			</CardContent>
		</Card>
	</TabsContent>

	<TabsContent value="billing">
		<Card class="mt-6 max-w-2xl">
			<CardHeader>
				<CardTitle level={2}>Billing</CardTitle>
				<CardDescription>Manage your plan and payment details.</CardDescription>
			</CardHeader>
			<CardContent class="flex flex-col gap-4">
				<div class="flex items-center justify-between rounded-lg border border-border p-4">
					<div>
						<p class="text-sm font-medium">Growth plan</p>
						<p class="text-sm text-muted-foreground">$49/month, renews Aug 7, 2026.</p>
					</div>
					<Badge variant="success">Active</Badge>
				</div>
				<p class="text-sm text-muted-foreground">Card on file: Visa ending in 4242.</p>
				<Button variant="outline" class="self-start">Update payment method</Button>
			</CardContent>
		</Card>
	</TabsContent>
</Tabs>
