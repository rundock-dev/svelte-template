# Unit Testing (Vitest)

Fast, node-only tests for pure logic — no browser, no DOM, no SvelteKit runtime.
Behaviour that touches markup or the DOM belongs in Playwright, not here — see
[TESTING_STRATEGY.md](TESTING_STRATEGY.md).

## File conventions

- Colocate: `src/lib/utils/format.ts` → `src/lib/utils/format.spec.ts`, next to the
  code it tests.
- Or drop cross-cutting tests in `tests/unit/`.
- Either `.test.ts` or `.spec.ts` works — this template uses `.spec.ts`.
- `src/**/*.svelte.spec.ts` is reserved for the optional component-testing add-on
  (below) and is explicitly excluded from the `unit` project — don't put node-only
  tests there.

## The `unit` Vitest project

`vite.config.ts` defines a single `node`-environment project:

```ts
test: {
	// A test with no assertion is a bug, not a pass.
	expect: { requireAssertions: true },
	projects: [
		{
			extends: './vite.config.ts',
			test: {
				name: 'unit',
				environment: 'node',
				include: ['src/**/*.{test,spec}.{js,ts}', 'tests/unit/**/*.{test,spec}.{js,ts}'],
				exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
			}
		}
	]
}
```

`environment: 'node'` means no DOM globals (`document`, `window`) exist — if a test
needs them, it belongs in Playwright or the component-testing add-on, not here.

### `expect.requireAssertions`

Every test must call at least one `expect(...)`. Without this, a test with a bug in
its own setup (an `await` that resolves before the assertion inside it runs, a
forgotten `expect` in a copy-pasted test) reports a silent pass instead of failing. If
you see `Error: expected at least one assertion`, the test itself is broken — fix the
test, not the flag.

## Running

| Command                | Use                                                    |
| ---------------------- | ------------------------------------------------------ |
| `pnpm test:unit`       | One-shot run — what CI and `pnpm validate` run         |
| `pnpm test:unit:watch` | Watch mode — reruns on save, use while writing/TDD-ing |

## Worked example: `formatRelativeTime`

`src/lib/utils/format.ts` takes `now` as a parameter specifically so it's testable
without mocking the clock:

```ts
// src/lib/utils/format.spec.ts
import { describe, expect, it } from 'vitest';
import { formatRelativeTime } from './format';

describe('formatRelativeTime', () => {
	const now = new Date('2026-07-07T12:00:00Z');

	it('formats the past as "… ago"', () => {
		expect(formatRelativeTime('2026-07-04T12:00:00Z', now, 'en')).toBe('3 days ago');
	});

	it('formats the future as "in …"', () => {
		expect(formatRelativeTime(new Date('2026-07-07T14:00:00Z'), now, 'en')).toBe('in 2 hours');
	});

	it('falls back to seconds for sub-minute differences', () => {
		expect(formatRelativeTime(new Date('2026-07-07T11:59:58Z'), now, 'en')).toBe('2 seconds ago');
	});

	it('accepts epoch millis, not just a Date', () => {
		expect(formatRelativeTime(now.getTime() - 60_000, now, 'en')).toBe('1 minute ago');
	});
});
```

No mocking library, no fake timers — `now` is just an argument. This is the pattern to
copy for anything else that reads the clock, `Math.random`, or another ambient input:
**take it as a parameter with a default**, don't reach for `vi.useFakeTimers()` unless
the code genuinely can't be restructured that way.

## Guidance

- **Keep helpers pure.** A function of its arguments only (no `fetch`, no reading
  `window`/`document`, no module-level mutable state) is trivially unit-testable and
  never needs a mock. `src/lib/utils/index.ts` states this as the bar for anything
  living there.
- **Mock sparingly.** Only mock genuine externalities — network calls, timers, a
  third-party SDK. Don't mock your own modules just to isolate a unit; if two of your
  functions are so entangled you need to mock one to test the other, that's a sign to
  simplify the dependency, not to add a mock.
- **One behaviour per `it`.** Prefer several small, named tests (as above) over one
  test with five unrelated assertions — a failure then tells you exactly which
  behaviour broke.

## Optional: component-testing add-on

Off by default (see
[TESTING_STRATEGY.md](TESTING_STRATEGY.md#why-component-tests-are-optional-not-default)
for why). To turn it on:

```bash
npx sv add vitest
```

Accept the component-testing prompt — it installs `@testing-library/svelte`,
`@testing-library/jest-dom`, and `jsdom`, then adds a second Vitest project (typically
`name: 'client'`, `environment: 'jsdom'`) alongside the existing `unit` one in
`vite.config.ts`. Convention once enabled: `Component.svelte.spec.ts` next to the
component — exactly the pattern `vite.config.ts`'s `exclude` already reserves.

Doing it by hand instead: install the three packages above, add a project entry with
`environment: 'jsdom'` and `include: ['src/**/*.svelte.{test,spec}.{js,ts}']` (and drop
the existing `unit` project's matching `exclude` entry), then write tests with
`render()`/`screen.getBy*` from `@testing-library/svelte`.
