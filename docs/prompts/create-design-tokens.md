# Prompt: create or change design tokens

Copy the block below for a rebrand or a token-set extension. Use the full
design-discovery chain for a rebrand; use the short path for a single token addition.

---

You are changing the design-token set in `src/app.css` for this SvelteKit template.
Read `docs/ui/DESIGN_TOKENS.md` and `docs/ui/TAILWIND_RULES.md` before touching
anything — `src/app.css` is the _only_ place a raw colour/radius/shadow value is
allowed to exist (see `docs/adr/0002-use-tailwind-design-tokens.md` for why).

## Scope

- **Kind of change:** `<full rebrand | new semantic token pair (e.g. "brand") | single value tweak (e.g. darker primary)>`
- **Brand input (if rebranding):** `<brand guidelines, existing marketing site, or "generate one from this description: ...">`

## Steps

### Full rebrand

Run the prompt chain in `docs/ui/setup/`, in order — don't hand-write a full new
palette from scratch:

1. `01-design-discovery-prompt.md` — gathers the brand brief.
2. `02-generate-design-tokens-prompt.md` — turns it into `:root`/`.dark` HSL values.
3. `03-generate-tailwind-theme-prompt.md` — maps them into `@theme inline`.
4. `04-generate-component-rules-prompt.md` — regenerates `docs/ui/COMPONENT_RULES.md`'s
   allowed-colour list if it changed.

### Single token addition or tweak

1. Add the raw value to **both** `:root` and `.dark` in `src/app.css` — never one
   without the other.
2. If it's a new semantic pair (not an existing token's value changing), map it in
   `@theme inline` immediately below the existing colour block
   (`--color-<name>: var(--<name>)`), and update the allowed-colour list in
   `docs/ui/TAILWIND_RULES.md` and `docs/ui/DESIGN_TOKENS.md` in the same change — that
   list must stay exhaustive.
3. **Verify AA contrast** for every pair (4.5:1 normal text, 3:1 large text/UI) in
   _both_ light and dark — use a contrast checker
   (`https://webaim.org/resources/contrastchecker/`), not eyeballing. See
   `docs/quality/ACCESSIBILITY_STANDARD.md`.
4. Do **not** touch any `.svelte` component file — the whole point of the token
   system is that a value change here doesn't require a component edit. If you find
   yourself editing a component to make a new token look right, the token is wrong,
   not the component.

## Files

- `src/app.css` only (plus `docs/ui/TAILWIND_RULES.md` / `docs/ui/DESIGN_TOKENS.md` if
  the allowed-token list changed)

## Forbidden

- Adding a `tailwind.config.ts` — this template is CSS-first, there is nowhere else
  tokens live.
- A token value that only meets AA contrast in one of light/dark.
- Editing a component's `class` string to compensate for a token that doesn't look
  right — fix the token.

## Definition of done

- [ ] Both `:root` and `.dark` updated together.
- [ ] Every new/changed pair passes AA contrast in both modes.
- [ ] `pnpm run dev`, spot-check the change on at least one page in both light and
      dark (toggle via the app's theme control).
- [ ] `pnpm lint` passes (Prettier formats `app.css` too).
- [ ] No `.svelte` file touched, unless this change also introduced a genuinely new
      utility category — in which case say so explicitly and list which components
      adopted it.
