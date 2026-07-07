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

<Seo title="Log in · Northwind" description="Sign in to your Northwind account." noindex />

<Card>
	<CardHeader>
		<CardTitle level={1}>Welcome back</CardTitle>
		<CardDescription>Sign in to continue to your dashboard.</CardDescription>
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

			<FormField label="Password" error={form?.errors?.password?.[0]} required>
				{#snippet children({ id, describedBy, invalid })}
					<Input
						{id}
						aria-describedby={describedBy}
						{invalid}
						name="password"
						type="password"
						autocomplete="current-password"
						required
					/>
				{/snippet}
			</FormField>

			<SubmitButton loading={submitting} class="w-full">Sign in</SubmitButton>
		</form>
	</CardContent>
</Card>

<p class="mt-4 text-center text-sm text-muted-foreground">
	No account?
	<a href={resolve('/signup')} class="font-medium text-primary hover:underline">Create one</a>
</p>
