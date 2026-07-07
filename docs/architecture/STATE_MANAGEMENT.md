# State management standard

Where a piece of state lives, in order of preference. Climb this list only as far as you
need to — most state stops at rung one.

## The hierarchy

1. **Local component state** — `$state`/`$derived` inside the component that uses it. The
   default. If nothing else needs it, it stays here.
2. **Lifted state** — two or three components need the same value → lift it to their
   closest common ancestor, pass it down via props and callback props. No store required.
3. **URL state** — anything that should survive a refresh, work with the back button, or be
   shareable as a link: filters, search, sort, pagination, the active tab. Lives in the URL,
   not in `$state`.
4. **Server state** — data returned by a `load` function. Read it via the `data`/`form`
   props SvelteKit gives the page; don't copy it into a client store.
5. **Shared client state** (a runes store in a `.svelte.ts` module) — last resort, for state
   with no natural owning component _and_ no server representation. `toast.svelte.ts` is the
   only instance of this pattern in the template.
6. **Context** (`setContext`/`getContext`) — when state should be shared across a subtree
   (a multi-step wizard's steps) but must not leak to the rest of the app the way a global
   module does.

## Decision table

| Need                                                    | Use                                      | Don't                                                           |
| ------------------------------------------------------- | ---------------------------------------- | --------------------------------------------------------------- |
| Toggle/hover/local draft, used by one component         | `$state` in that component               | a store                                                         |
| Shared by a couple of sibling components                | lift to parent, pass via props/callbacks | context or a global store for two components                    |
| Filter, search term, sort, page number, active tab      | URL search params (below)                | `$state` — it vanishes on refresh and can't be shared as a link |
| A list/record/user loaded from the backend              | the `load` function's return value       | duplicating it into a `$state` or a store                       |
| Toast queue, command-palette open state, theme override | global runes store (`.svelte.ts`)        | a class singleton, `window` globals                             |
| State scoped to one subtree (wizard, tabs)              | `setContext`/`getContext`                | a global store visible to the whole app                         |

## URL state

Read with `page` from `$app/state` (the runes-based replacement for the `$page` store —
values update via fine-grained reactivity, no `$:` legacy reactive statements needed), write
with `goto` from `$app/navigation`:

```svelte
<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const query = $derived(page.url.searchParams.get('q') ?? '');

	function search(value: string) {
		const url = new URL(page.url);
		value ? url.searchParams.set('q', value) : url.searchParams.delete('q');
		goto(`${resolve('/search')}?${url.searchParams}`, { keepFocus: true, replaceState: true });
	}
</script>
```

`replaceState: true` avoids spamming browser history on every keystroke; use the default
(pushed entry) for a genuine navigation like changing pages.

## Server state stays in `load`

Don't do this:

```ts
// DON'T — duplicating server data into a client store
let projects = $state<Project[]>([]);
onMount(async () => { projects = await (await fetch('/api/projects')).json(); });
```

Do this — the `load` function already fetched it, has already run on the server, and
SvelteKit already re-runs it on navigation/`invalidate`:

```svelte
<script lang="ts">
	let { data } = $props();
</script>
{#each data.projects as project}...{/each}
```

If you need an optimistic local edit on top of server data, derive local state _from_ the
prop and reconcile — don't fork a second source of truth. See
[API_DATA_STANDARD.md](API_DATA_STANDARD.md) for the optimistic-UI rules.

## Shared client state — the runes-store pattern

`src/lib/components/ui/toast/toast.svelte.ts` is the canonical (and, deliberately, the
_only_) example of a global store in this template:

```ts
export const toasts = $state<ToastItem[]>([]);

export function dismissToast(id: string): void {
	const index = toasts.findIndex((t) => t.id === id);
	if (index !== -1) toasts.splice(index, 1);
}
```

A plain module-level `$state` plus exported functions that mutate it — no class, no
constructor, no `writable()`. Any component imports the same binding and gets the same
reactive array.

**SSR safety warning:** a module is instantiated once per server process, not once per
request. State in a `.svelte.ts` module is shared across every concurrent request that
process handles. That's fine for toast (purely client-side — the module only ever mutates
in the browser, triggered by browser events) and would be a data leak between users for
anything holding per-request or per-user data. Never put session data, request-scoped
values, or anything from `locals`/`load` into a global runes store. That data belongs in
`load` + page props (rung 4), full stop.

Before adding a new global store, check it against both halves of rung 5: no component owns
it, _and_ the server has no copy of it. If the server has a copy, you want a `load` function.
If one component could reasonably own it, you want `$state` or a lifted prop.

## Context, when a store is too broad

`setContext`/`getContext` share state down a subtree without making it visible to the whole
app — useful when a global store would work but its blast radius (any file can import and
mutate it) is bigger than the actual sharing need. Prefer it over a global `.svelte.ts` store
whenever the state is meaningful only within one feature's component tree.

## Rules

- Don't reach for a store because a store is available — reach for it because rungs 1–4
  genuinely don't fit.
- Never `$state` a copy of something `load` already returned.
- A `.svelte.ts` global store is client-only state. If it needs the server, it's the wrong
  layer.
- One store per genuinely distinct concern — don't grow `toast.svelte.ts` into a catch-all
  app-state module.
