# `src/lib/components/forms/`

**Purpose:** the accessible label + control + hint/error wiring every form reuses —
`FormField`, `FormHint`, `FormError`, `SubmitButton`. `ui/Input`/`Textarea`/`Select` stay
dumb (control only); this folder is where validity/labelling decisions live.

**Allowed here:** composition components that wrap a `ui/` control via a `children`
snippet and wire `id`/`aria-describedby`/`invalid`. `FormField`'s children snippet
receives exactly `{ id, describedBy, invalid }` — spread those onto the wrapped control.

**Not allowed here:** the controls themselves (those are `ui/`), zod schemas or
`Actions` handlers (those are route `+page.server.ts` concerns), array-shaped error props
— `FormField`'s `error` is a single `string`, so pass the field's first message
(`form?.errors?.email?.[0]`), not the whole array.

**Naming:** single-file, `PascalCase.svelte` directly in this folder. Export added to
`forms/index.ts`.

**Example:**

```svelte
<FormField label="Email" error={form?.errors?.email?.[0]} required>
	{#snippet children({ id, describedBy, invalid })}
		<Input {id} aria-describedby={describedBy} {invalid} name="email" />
	{/snippet}
</FormField>
```

Canonical working form: `src/routes/(auth)/login/+page.svelte` +
`+page.server.ts`. Full standard: `docs/architecture/FORMS_STANDARD.md`.
