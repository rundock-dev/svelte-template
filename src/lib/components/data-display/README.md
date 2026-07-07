# `src/lib/components/data-display/`

**Purpose:** components for showing data once it's loaded — `MetricCard`, `StatusBadge`,
`DataTable`, `Timeline`, `ActivityFeed`.

**Allowed here:** presentation-only components driven entirely by props (rows, items,
status values). `StatusBadge` also exports its `Status` type union for callers to type
against.

**Not allowed here:** `fetch`, pagination/sorting business logic (a `DataTable` renders
rows and emits events — filtering/sorting state lives in the route that owns the data),
business-specific formatting — reach for `$lib/utils/format` (`formatDate`,
`formatRelativeTime`) instead of hand-rolling date/number strings here.

**Naming:** single-file, `PascalCase.svelte` directly in this folder. Export (and any
derived type) added to `data-display/index.ts`.

**Example:**

```ts
import { MetricCard, DataTable, type Status } from '$lib/components/data-display';
```

Component contract: `docs/ui/COMPONENT_RULES.md`.
