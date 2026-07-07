# `src/lib/components/ui/`

**Purpose:** design-system primitives — the reusable, presentation-only building blocks
with no opinion about a specific page (Button, Input, Card, Toast, …).

**Allowed here:** dumb primitives that render and emit only. Interactive primitives with
focus-trap/keyboard-menu semantics (dialog, dropdown-menu, select, switch, checkbox,
radio-group, tabs, tooltip) wrap `bits-ui` rather than being hand-rolled.

**Not allowed here:** `fetch`, business/validation logic, store writes (the one sanctioned
exception is `toast/toast.svelte.ts`'s transient client-only state), hardcoded routes
(`href`/navigation targets are always caller-supplied props).

**Naming:** single visual unit, no sub-parts → `PascalCase.svelte` directly in this folder
(`Button.svelte`, `Switch.svelte`). Multiple parts that compose together → a lowercase
folder + `index.ts` barrel (`card/`, `dialog/`, `radio-group/`). Every export — single-file
or compound — is re-exported from `ui/index.ts`, the one import path consumers use.

**Example:**

```ts
import { Button, Card, CardHeader, toast } from '$lib/components/ui';
```

Full contract (typed props, `class?` merge order, variant recipes via `tv()`, bits-ui
wrapper shape, accessibility checklist): `docs/ui/COMPONENT_RULES.md`.
