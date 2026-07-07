# TypeScript Standard

Every line of TypeScript in this repo compiles under `strict: true` with zero `any`.
This is not aspirational — `pnpm typecheck` is part of `pnpm validate` and CI.

## Compiler configuration

`tsconfig.json` extends the SvelteKit-generated config and turns on the strict set:

```json
{
	"extends": "./.svelte-kit/tsconfig.json",
	"compilerOptions": {
		"strict": true,
		"checkJs": true,
		"moduleResolution": "bundler",
		"resolveJsonModule": true,
		"skipLibCheck": true
	}
}
```

`strict` implies `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, etc. — do
not narrow this back down in a project override. If a value can be `null`/`undefined`,
the type must say so; handle it, don't assert it away.

## Hard rules

- **No `any`.** Not as a type annotation, not inferred. If you don't know the shape yet,
  use `unknown` and narrow it before use.
- **No implicit any.** Every function parameter, every module-boundary value, is typed.
- **No `@ts-ignore` / `@ts-expect-error`.** A suppressed error is a bug wearing a
  disguise. Fix the type. If a third-party type is genuinely wrong, fix it locally with
  a narrow, named type (`type FixedFoo = Omit<Foo, 'bar'> & { bar: string }`), not a
  blanket suppression.
- **No unsafe assumptions about server data.** Anything crossing a trust boundary
  (form input, query params, `fetch` responses, environment variables) is validated,
  not cast.
- `eslint.config.js` runs `typescript-eslint` recommended rules on top of this — `pnpm
lint` catches most violations before `pnpm typecheck` even runs.

## Typed `load` functions

SvelteKit generates `./$types` per route from your route's own exports — always import
from there, never hand-write the type.

`src/routes/blog/[slug]/+page.server.ts` (server-only load, e.g. touches a DB/secret):

```ts
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getPost } from '$lib/server/posts';

export const load: PageServerLoad = async ({ params }) => {
	const post = await getPost(params.slug);
	if (!post) error(404, { message: 'Post not found', code: 'POST_NOT_FOUND' });
	return { post };
};
```

`src/routes/blog/+page.ts` (universal load, runs on server AND client — no secrets,
no privileged DB access):

```ts
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const res = await fetch(`/api/posts?tag=${params.tag}`);
	const posts: Post[] = await res.json();
	return { posts };
};
```

Rule of thumb: default to `+page.server.ts` for anything touching a database, secret,
or server-only module. Reach for `+page.ts` only when the data must also be fetchable
client-side (client-side navigation re-runs it, `+page.server.ts` load re-runs only on
the server).

`App.Error` (`src/app.d.ts`) is the only shape allowed to reach `+error.svelte` — keep
it user-safe, no stack traces:

```ts
declare global {
	namespace App {
		interface Error {
			message: string;
			code?: string;
		}
	}
}
```

## Typed form `Actions`

`src/routes/contact/+page.server.ts`:

```ts
import { fail } from '@sveltejs/kit';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const contactSchema = z.object({
	email: z.string().email(),
	message: z.string().min(10).max(2000)
});

export const load: PageServerLoad = async () => {
	return {};
};

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const parsed = contactSchema.safeParse(Object.fromEntries(formData));

		if (!parsed.success) {
			return fail(400, {
				errors: parsed.error.flatten().fieldErrors,
				values: { email: formData.get('email')?.toString() ?? '' }
			});
		}

		await sendContactEmail(parsed.data);
		return { success: true };
	}
};
```

`Actions` (and the `PageServerLoad`/`RequestHandler` family) are exported per-route by
SvelteKit's generated `./$types` — the shape of `formData()` / `request.json()` is
never typed for you, which is exactly why every action **must** run its input through a
zod schema before touching it. Never destructure `Object.fromEntries(formData)` and use
it directly — `FormDataEntryValue` is `string | File`, not the type you want.

## zod for ALL external input

Anything that didn't originate as a literal in your own source is "external": form
submissions, `fetch` JSON, `PUBLIC_*`/server env vars read at runtime, `page.data` from
a load you don't fully control, third-party webhook bodies. Parse it with zod at the
boundary; consume the _inferred_ type everywhere downstream.

```ts
import { z } from 'zod';

const userSchema = z.object({
	id: z.string().uuid(),
	email: z.string().email(),
	role: z.enum(['admin', 'member'])
});

type User = z.infer<typeof userSchema>;

const res = await fetch('/api/user');
const user = userSchema.parse(await res.json()); // throws on bad shape — good, fail loud
```

Use `.safeParse` (not `.parse`) when you need to branch on failure without a try/catch —
form actions and anywhere a bad shape is an expected, user-facing case rather than a bug.

## Typed component props

Every component's `Props` interface extends the relevant HTML attributes type from
`svelte/elements`, omits `class` (so it can be redeclared as `string | undefined` and
merged via `cn()`), and is passed through `$props()`. From
`src/lib/components/ui/Button.svelte`:

```svelte
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends Omit<HTMLButtonAttributes, 'class'> {
		variant?: ButtonVariant;
		size?: ButtonSize;
		loading?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		loading = false,
		class: className,
		children,
		...rest
	}: Props = $props();
</script>
```

For bits-ui wrappers, extend the primitive's own prop type instead of `HTMLxAttributes`
— see `src/lib/components/ui/Switch.svelte`:

```svelte
<script lang="ts">
	import { Switch as SwitchPrimitive, type WithoutChildrenOrChild } from 'bits-ui';

	interface Props extends WithoutChildrenOrChild<SwitchPrimitive.RootProps> {
		class?: string;
	}
</script>
```

Never type a prop as `any` "to make it compile" — if the prop is genuinely open-ended,
type it as `unknown` and narrow, or as a precise union.

## Discriminated unions for UI state

Model loading/error/success as a tagged union, not a pile of independent booleans. A
union makes invalid states (`loading: true, error: 'x'`) unrepresentable — the compiler
rejects them instead of you debugging them at runtime.

```ts
type FetchState<T> =
	| { status: 'idle' }
	| { status: 'loading' }
	| { status: 'error'; message: string }
	| { status: 'success'; data: T };

let state = $state<FetchState<Post[]>>({ status: 'idle' });

// Narrowing works because `status` is the discriminant:
if (state.status === 'error') {
	console.log(state.message); // typed, no `state.message` on other branches
}
```

Prefer this over `{ loading: boolean; error?: string; data?: T }` everywhere a
component or store models more than one mutually-exclusive state.

## Package scripts

| Script           | What it runs                                                             |
| ---------------- | ------------------------------------------------------------------------ |
| `pnpm typecheck` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`             |
| `pnpm check`     | Alias of `typecheck` (svelte-check under the hood)                       |
| `pnpm lint`      | `prettier --check .` then `eslint .`                                     |
| `pnpm format`    | `prettier --write .`                                                     |
| `pnpm test`      | `test:unit` then `test:e2e`                                              |
| `pnpm test:unit` | Vitest, node environment, `src/**/*.{test,spec}.ts`                      |
| `pnpm test:e2e`  | Playwright against the production build — see `PLAYWRIGHT_STANDARD.md`   |
| `pnpm validate`  | `typecheck && lint && test:unit && build` — run this before opening a PR |

Run `pnpm validate` locally before pushing; it is the fast local proxy for what CI
checks.
