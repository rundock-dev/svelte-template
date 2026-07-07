# `src/lib/utils/`

**Purpose:** pure, framework-agnostic helper functions — no Svelte, no DOM, safe to
import from both server and client code.

**Allowed here:** small, side-effect-free functions with no external state (`cn` for
Tailwind class merging, `formatDate`/`formatRelativeTime` built on the platform `Intl`
API). Trivially unit-testable — that's the bar for belonging here.

**Not allowed here:** components, stores/runes state, `fetch`, anything that only makes
sense in the browser or only on the server (server-only code goes in `src/lib/server/`
instead). Don't add a date/formatting library here — reach for `Intl` first (see
`format.ts`'s header comment and `docs/quality/PERFORMANCE_STANDARD.md`).

**Naming:** lowercase file per concern (`cn.ts`, `format.ts`), named exports, all
re-exported from `utils/index.ts`.

**Example:**

```ts
import { cn, formatDate } from '$lib/utils';
```

Unit tests for this folder live in `tests/unit/` (see `tests/README.md`).
