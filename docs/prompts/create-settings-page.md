# Prompt: create a settings page

Copy the block below for a forms-heavy preferences/settings page under the `(app)`
route group.

---

You are building a settings/preferences page in the SvelteKit template in this repo,
under `src/routes/(app)/`. Read `docs/architecture/FORMS_STANDARD.md`,
`docs/architecture/STATE_MANAGEMENT.md`, `docs/quality/TYPESCRIPT_STANDARD.md` (typed
form `Actions` + `zod` examples), and `docs/quality/ACCESSIBILITY_STANDARD.md` (labels,
`aria-describedby`) before writing any code.

## Page

- **Route:** `<e.g. /(app)/settings/profile>`
- **Fields:** `<list each field and its control — text, select, switch, checkbox, radio>`
- **Save behaviour:** `<full-page submit vs. per-field/per-section save; redirect after save?>`

## Steps

1. **Define a `zod` schema** for the form in `+page.server.ts`, matching each field.
   Every `Actions` handler runs `request.formData()` through `schema.safeParse(...)` —
   never destructure `Object.fromEntries(formData)` and use it directly.
2. **On invalid input**, `return fail(400, { errors: parsed.error.flatten().fieldErrors,
values: {...} })` so the page can re-render with the submitted values and per-field
   errors — don't silently drop what the user typed.
3. **Build each field with `FormField`** (`docs/architecture/FORMS_STANDARD.md`) — it wires
   the label, hint/error, and `aria-describedby` for you:
   ```svelte
   <FormField label="Email" error={form?.errors?.email?.[0]} required>
     {#snippet children({ id, describedBy, invalid })}
       <Input {id} aria-describedby={describedBy} {invalid} name="email" type="email"
         bind:value={email} />
     {/snippet}
   </FormField>
   ```
   Use `Select`/`Switch`/`Checkbox`/`RadioGroup` from `$lib/components/ui` for their
   respective control types — don't hand-roll a native `<select>`/`<input type=checkbox>`
   styling from scratch.
4. **Disable the submit button while pending** (`aria-busy`, `Button`'s `loading` prop)
   so a double-submit can't happen and the user gets feedback.
5. **On success**, call `toast.success('Saved', { description: '...' })` (see
   `docs/architecture/STATE_MANAGEMENT.md`) rather than a full-page redirect for an
   in-place settings save; redirect only if the save genuinely changes what page the
   user should be on next.
6. **Write the Playwright spec**: required-field validation shown, successful save
   with visible confirmation, a failed save re-rendering field errors, and full
   keyboard-only completion of the form (tab order, `Enter` submits).

## Files

- `src/routes/(app)/<slug>/+page.svelte`, `+page.server.ts`
- `tests/e2e/<slug>.spec.ts`

## Forbidden

- Trusting `Object.fromEntries(formData)` without a `zod` parse.
- A bare `<Input>`/`<Select>` with no associated `<label>`.
- A submit control with no disabled/busy state while the action is pending.
- Silently discarding field errors instead of returning them via `fail()`.

## Definition of done

- [ ] `pnpm typecheck` and `pnpm lint` pass.
- [ ] `pnpm test:e2e` passes: validation-error state, success state, failure state, and
      keyboard-only submission all covered.
- [ ] Every field has a real `<label for>`; every error is linked via
      `aria-describedby` and sets `aria-invalid` on its control.
- [ ] No `any` in the `zod` schema's inferred type or the `Actions` handler.
