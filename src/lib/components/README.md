# `src/lib/components/`

**Purpose:** every reusable component in the app, grouped by category.

**Allowed here:** the six category folders below — `ui/`, `layout/`, `marketing/`,
`forms/`, `feedback/`, `data-display/` — plus `Seo.svelte` (a cross-cutting `<head>`
helper, not a category of its own). Full contract: `docs/ui/COMPONENT_RULES.md`.

| Folder          | For                                                    |
| --------------- | ------------------------------------------------------ |
| `ui/`           | Design-system primitives (Button, Input, Card, Toast…) |
| `layout/`       | Page structure (Container, Section, AppShell…)         |
| `marketing/`    | Public-page sections (Hero, PricingSection…)           |
| `forms/`        | Form-composition wiring (FormField, SubmitButton…)     |
| `feedback/`     | Empty/loading/error/success state placeholders         |
| `data-display/` | Data UI (MetricCard, DataTable, Timeline…)             |

**Not allowed here:** business logic, `fetch`, route-specific markup — that lives in
`src/routes/`. A component with an opinion about one page's data shape belongs next to
that route, not in here.

**Naming:** single-file component → `PascalCase.svelte` directly in its category. A
component with multiple parts (`Card` + `CardHeader` + …) → a lowercase folder plus an
`index.ts` barrel, e.g. `ui/card/`. Every category folder has its own flat barrel
(`ui/index.ts`, `forms/index.ts`, …) — that's the only import path callers use.

**Example:**

```ts
import { Button, Card } from '$lib/components/ui';
import { FormField, SubmitButton } from '$lib/components/forms';
```

Full rules, the single-file-vs-compound decision, and the bits-ui wrapper pattern:
`docs/ui/COMPONENT_RULES.md`.
