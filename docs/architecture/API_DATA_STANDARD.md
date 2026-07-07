# API & data fetching standard

How this template calls external/internal APIs, validates what comes back, and shows
loading/empty/error states. No `any` crosses the network boundary — every response is
parsed by a zod schema before the rest of the app sees it.

## `apiFetch<T>` — the typed fetch wrapper

`src/lib/api/client.ts` (doesn't exist yet — add it the first time you call a real API):

```ts
import { z } from 'zod';

export class ApiError extends Error {
	constructor(
		message: string,
		public status: number
	) {
		super(message);
	}
}

interface ApiFetchOptions extends RequestInit {
	/** Pass the `fetch` from a load/action so SSR requests are tracked and credentialed. */
	fetch?: typeof fetch;
}

export async function apiFetch<T>(
	path: string,
	schema: z.ZodType<T>,
	{ fetch: customFetch = fetch, ...init }: ApiFetchOptions = {}
): Promise<T> {
	const response = await customFetch(path, init);

	if (!response.ok) {
		throw new ApiError(userMessageFor(response.status), response.status);
	}

	const json = await response.json();
	const parsed = schema.safeParse(json);
	if (!parsed.success) {
		// The shape is wrong, not the request — log the detail, never show it to the user.
		console.error('apiFetch: response failed validation', path, z.treeifyError(parsed.error));
		throw new ApiError('Unexpected response from the server.', response.status);
	}
	return parsed.data;
}

function userMessageFor(status: number): string {
	if (status === 401) return 'Please log in again.';
	if (status === 403) return "You don't have access to this.";
	if (status === 404) return 'Not found.';
	if (status >= 500) return 'Something went wrong. Please try again.';
	return 'Request failed.';
}
```

Usage — always pass a schema, never a bare generic:

```ts
// src/routes/(app)/products/+page.server.ts
import { z } from 'zod';
import { apiFetch } from '$lib/api/client';
import type { PageServerLoad } from './$types';

const productSchema = z.object({ id: z.string(), name: z.string(), price: z.number() });

export const load: PageServerLoad = async ({ fetch, depends }) => {
	depends('app:products');
	const products = await apiFetch('/api/products', z.array(productSchema), { fetch });
	return { products };
};
```

## Error handling → user-safe messages

Never render a caught error's `message` directly — it might be a stack trace, a DB
constraint name, or a third-party API's internal wording. `apiFetch` above already maps
HTTP status → a small fixed set of user-safe strings; keep that mapping in one place
(`userMessageFor`), not scattered across every call site.

| Status                | User sees                                                           |
| --------------------- | ------------------------------------------------------------------- |
| 401                   | "Please log in again."                                              |
| 403                   | "You don't have access to this."                                    |
| 404                   | "Not found."                                                        |
| 5xx / network failure | "Something went wrong. Please try again."                           |
| schema mismatch       | "Unexpected response from the server." (logged in full server-side) |

Full layered model, including how this interacts with `handleError` and form actions:
[ERROR_HANDLING.md](ERROR_HANDLING.md).

## Loading / empty / error states

Data loaded by `load` has no "loading" state on first render — the navigation waits for it.
These three states matter for anything fetched _after_ the page is already up: a
client-triggered re-fetch, a widget with its own data, or navigation itself.

```svelte
<script lang="ts">
	import { navigating } from '$app/state';
	let { data, error }: { data: { products: Product[] }; error?: string } = $props();
</script>

{#if navigating.to}
	<LoadingState />
{:else if error}
	<ErrorState message={error} onretry={() => invalidate('app:products')} />
{:else if data.products.length === 0}
	<EmptyState title="No products yet" />
{:else}
	<!-- render data.products -->
{/if}
```

`LoadingState`/`EmptyState`/`ErrorState` live in `src/lib/components/feedback/` (empty
today — add them as small primitives following the same shape as `Card`: a root element,
semantic tokens, a `class` prop merged with `cn()`). `ErrorState` takes the already-mapped
user-safe `message` plus an `onretry` callback prop; it never receives a raw `Error`.

## Retry rules

- A **GET** that failed on a network error or 5xx may offer a manual "Retry" button wired
  to `invalidate()`/`invalidateAll()`. Don't auto-retry silently — a silent retry loop hides
  a struggling backend from the user and can make an outage worse.
- A **mutation** (POST/PUT/PATCH/DELETE) never auto-retries. Without an idempotency key, a
  retried mutation can double-submit. Let the user resubmit deliberately.
- One retry path (`invalidate`/re-run the action), not a bespoke retry mechanism per
  feature.

## Optimistic UI rules

Use it only when the mutation is low-risk and trivially revertible: toggling a boolean,
reordering a list, liking a post. Update local `$state` immediately, then reconcile:

```ts
async function toggleLike(id: string) {
	const previous = liked;
	liked = !liked; // optimistic
	try {
		await apiFetch(`/api/posts/${id}/like`, likeResponseSchema, { method: 'POST' });
	} catch {
		liked = previous; // revert
		toast.error('Could not update — please try again.');
	}
}
```

Don't use optimistic UI for anything destructive (deletes), anything with server-side
validation that commonly rejects the request (checkout, forms with business rules), or
anything the user needs confirmed before moving on (payments). Wait for the real response
there.

## Caching rules

- `load` functions are already de-duplicated per navigation by SvelteKit — don't build a
  second cache layer on top.
- Call `depends('your:key')` inside a `load` for anything a mutation elsewhere should be
  able to invalidate; call `invalidate('your:key')` (or `invalidateAll()`) after that
  mutation succeeds — typically inside a form action's `use:enhance` `update()` callback,
  or right after an imperative `apiFetch` call.
- For your own `+server.ts` endpoints, set real HTTP cache headers
  (`Cache-Control: max-age=…, must-revalidate` or similar) — SvelteKit's `fetch` during
  `load` respects them like any other HTTP client.
- Don't hand-roll a client-side cache (a `Map` of responses, a TTL wrapper) — `depends`/
  `invalidate` plus HTTP caching covers the standard cases here.
