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
	import { SuccessState } from '$lib/components/feedback';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);
</script>

<Seo title="Reset password · Northwind" description="Reset your Northwind password." noindex />

<Card>
	{#if form?.success}
		<CardContent class="pt-6">
			<SuccessState
				title="Check your email"
				description="If an account exists for that address, we've sent a reset link."
			/>
		</CardContent>
	{:else}
		<CardHeader>
			<CardTitle level={1}>Reset your password</CardTitle>
			<CardDescription>Enter your email and we'll send a reset link.</CardDescription>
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

				<SubmitButton loading={submitting} class="w-full">Send reset link</SubmitButton>
			</form>
		</CardContent>
	{/if}
</Card>

<p class="mt-4 text-center text-sm text-muted-foreground">
	<a href={resolve('/login')} class="font-medium text-primary hover:underline">Back to log in</a>
</p>
