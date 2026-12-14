# ADR-0007: One registry folder per primitive library

## Status

Accepted

## Date

2026-12-14

## Context

All Sulaf items are built on Reka UI. To add items built on another headless library, such as Ark UI, the same item name (`autocomplete`) must be able to exist once per library. The old layout, `packages/registry/src/<kind>/<name>/`, had room for only one.

Two reference registries solve this:

- `unovue/shadcn-vue` keeps kind folders under a base: `registry/bases/reka/{ui,components,blocks,examples,lib}/`.
- `fontanaen/vuzeno` uses one flat folder per library: `packages/registry/ark-ui/<name>/`, with the kind taken from the item.

## Decision

- Items live in `packages/registry/src/<base>/<kind>/<name>/`. A base is a primitive library folder, such as `reka`. The kind folders stay as they are.
- Items that use no primitive library (hooks, lib, themes) live in the `shared` base. Any base may import a shared item. A shared item imports no other base, and a base item imports only its own base and `shared`. The import transform enforces this.
- Demos live inside their item, in `src/<base>/<kind>/<name>/examples/`.
- An item's id is `<base>/<name>`, or just `<name>` in `shared`. Ids are unique; names are unique only inside a base. The id is the item's path under `/r/`:
  - `https://sulaf.dev/r/reka/autocomplete.json`
  - `https://sulaf.dev/r/use-github.json`
- With the `@sulaf` namespace (`/r/{name}.json`), users run `add @sulaf/reka/autocomplete`. shadcn-vue 2.8.2 matches `@namespace/(.+)` and puts the whole rest, slash included, into `{name}`. This was read from the CLI source, not tested with an install.
- The build stages each base on its own (`dist/.stage/<base>/`) and builds it into `dist/r/<base>/`, or into `dist/r/` for `shared`. Staged and published file paths drop the base (`src/<kind>/<name>/...`), so the CLI places files exactly as ADR-0003 records, whatever the base.
- `dist/r/index.json` and `dist/r/registry.json` list every base, with ids.

## Alternatives

- **vuzeno's flat `<base>/<name>/`:** rejected. Every script reads the kind from the folder, and the CLI install rules depend on the kind (ADR-0003, S1).
- **Keep Reka at `/r/<name>.json` and prefix other bases (`ark-autocomplete`):** rejected. Bases would be treated unequally, and names would carry the library twice.

## Consequences

- Reka item URLs moved from `/r/<name>.json` to `/r/reka/<name>.json`. Old links break.
- A new base needs a folder under `src/`, its npm package in `packages/registry/package.json`, and its name in `REGISTRY_BASES` in `apps/docs/nuxt.config.ts`.
- `@sulaf/ui` holds Reka-based shadcn-vue primitives. A base built on another library imports that library directly, or gets its own primitives in its `ui` folder.
- The docs register components and demos from every base globally, by name. Two bases with a component or demo of the same name need a docs change (for example a base switcher) before both can be shown.
- Re-run ADR-0003 S1 and S5 with `pnpm e2e` to confirm installs from `/r/reka/` and `@sulaf/reka/<name>`.
