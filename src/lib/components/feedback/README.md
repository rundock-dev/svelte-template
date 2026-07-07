# `src/lib/components/feedback/`

**Purpose:** cross-page state placeholders — `EmptyState`, `LoadingState`, `ErrorState`,
`SuccessState` — the four states any data-driven view can be in.

**Allowed here:** presentation-only placeholders rendered by the route/page based on its
own loading/error/empty/success state. `ErrorState` takes a `message` and an optional
retry callback prop; it never decides what went wrong itself.

**Not allowed here:** `fetch` or retry logic (the callback comes from the caller, e.g.
`onretry={() => invalidate('app:widget')}`), business logic, or a fixed error message
baked into the component — the caller always supplies the copy.

**Naming:** single-file, `PascalCase.svelte` directly in this folder. Export added to
`feedback/index.ts`.

**Example:**

```svelte
{#if error}
	<ErrorState message={error} onretry={() => invalidate('app:widget')} />
{/if}
```

Full loading/empty/error state pattern: `docs/architecture/API_DATA_STANDARD.md` and
`docs/architecture/ERROR_HANDLING.md`.
