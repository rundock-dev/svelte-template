<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import {
		Card,
		CardHeader,
		CardTitle,
		CardDescription,
		CardContent,
		Input
	} from '$lib/components/ui';
	import { FormField, SubmitButton } from '$lib/components/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);
</script>

<Seo title="Sign up · Northwind" description="Create your Northwind account." noindex />

<Card>
	<CardHeader>
		<CardTitle level={1}>Create your account</CardTitle>
		<CardDescription>Start your free trial — no card required.</CardDescription>
	</CardHeader>
	<CardContent>
		<form
			method="POST"
			class="flex flex-col gap-4"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			}}
		>
			<FormField label="Name" error={form?.errors?.name?.[0]} required>
				{#snippet children({ id, describedBy, invalid })}
					<Input
						{id}
						aria-describedby={describedBy}
						{invalid}
						name="name"
						autocomplete="name"
						required
						value={form?.name ?? ''}
					/>
				{/snippet}
			</FormField>

			<FormField label="Email" error={form?.errors?.email?.[0]} required>
				{#snippet children({ id, describedBy, invalid })}
					<Input
						{id}
						aria-describedby={describedBy}
						{invalid}
						name="email"
						type="email"
						autocomplete="email"
						required
						value={form?.email ?? ''}
					/>
				{/snippet}
			</FormField>

			<FormField
				label="Password"
				hint="At least 8 characters."
				error={form?.errors?.password?.[0]}
				required
			>
				{#snippet children({ id, describedBy, invalid })}
					<Input
						{id}
						aria-describedby={describedBy}
						{invalid}
						name="password"
						type="password"
						autocomplete="new-password"
						required
					/>
				{/snippet}
			</FormField>

			<SubmitButton loading={submitting} class="w-full">Create account</SubmitButton>
		</form>
	</CardContent>
</Card>

<p class="mt-4 text-center text-sm text-muted-foreground">
	Already have an account?
	<a href={resolve('/login')} class="font-medium text-primary hover:underline">Log in</a>
</p>
