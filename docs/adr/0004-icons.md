# ADR-0004: Icons are translated by the shadcn-vue CLI

## Status

Accepted

## Date

2026-12-13

## Context

A Sulaf item must install with the `iconLibrary` in the user's `components.json`, also with a plain `shadcn-vue add`. The first plan was an `IconPlaceholder` component and one built JSON per library.

The current `shadcn-vue` has no `IconPlaceholder` support. It rewrites `@lucide/vue` imports, template tags and the package dependency to the user's library.

## Decision

Items import from `@lucide/vue`. There is no placeholder, build transform or per-library JSON. The rules are in [`CONTRIBUTING.md`](../../CONTRIBUTING.md#icons).

With per-library JSON, the URL would choose the icons, not `components.json`.

## What was run

A throwaway item was added to empty projects.

- `tabler`: `CheckIcon` became `IconCheck` from `@tabler/icons-vue`, and that package was installed.
- `phosphor`: `CheckIcon` became `PhCheck` from `@phosphor-icons/vue`, and that package was installed.
- `FlameKindlingIcon`, not in the map: kept its name but was imported from `@tabler/icons-vue`.
- `:is="CheckIcon"`: not renamed.
- `hugeicons`: imported from `@hugeicons/vue` without the wrapper component. It does not work.

## Consequences

- Only icons in shadcn-vue's map can be used. The registry `check` script requires a `tabler` equivalent.
- `hugeicons` users get broken icon imports until shadcn-vue fixes it.
- `radix` and `remixicon` were not run.
- Run these cases again when `shadcn-vue` is updated.
