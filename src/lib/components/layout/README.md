# `src/lib/components/layout/`

**Purpose:** page-structure primitives — the scaffolding a page is built from
(`Container`, `Section`, `Stack`, `Grid`, `PageHeader`, `Topbar`, `Sidebar`, `AppShell`).

**Allowed here:** presentation-only structural components. No fetching, no business
logic, no knowledge of what content they wrap. Nav items, headers, and actions are always
snippets or caller-supplied elements — never hardcoded routes.

**Not allowed here:** anything specific to one page's data (that's a route concern), and
anything that duplicates a `ui/` primitive's job (a `Card` is content, not structure).

**Naming:** single-file only so far — `PascalCase.svelte` directly in this folder. If a
layout primitive ever grows sub-parts, follow the `ui/card/` compound pattern (folder +
`index.ts`). Every export goes through `layout/index.ts`.

**Example:**

```ts
import { Container, Section, AppShell } from '$lib/components/layout';
```

Composition patterns (which primitives combine for a dashboard vs. a settings page vs. a
marketing shell): `docs/ui/LAYOUT_PATTERNS.md`. Component contract: `docs/ui/COMPONENT_RULES.md`.
