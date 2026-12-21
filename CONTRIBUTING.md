# Contributing to Sulaf

## Setup

Node 22.13 or later (CI uses 24), and pnpm 12.14.

```bash
corepack enable && pnpm install && pnpm dev
```

| Folder                | Content                                        |
| :-------------------- | :--------------------------------------------- |
| `packages/registry`   | The items, their demos and the registry build  |
| `packages/ui`         | shadcn-vue primitives, written only by the CLI |
| `packages/transforms` | Import rewriting for the build                 |
| `apps/docs`           | The docs site                                  |
| `skills/sulaf`        | The agent skill for users of the registry      |

## Commits and agent files

Write commits as `type(scope): description`. The scope is the item or package name, `docs` or `shared`. The types are `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf` and `ci`.

`AGENTS.md` holds the hard rules for agents. After you change them, run `pnpm agents:sync`. After you change an item name or description, run `pnpm build && pnpm skill:sync`.

These rules come from [ADR-0003](docs/adr/0003-cli-behaviour.md), which records how the current `shadcn-vue` behaves.

## New items

```bash
pnpm new:component tags-input-plus --category inputs     # kind: ui, base: reka
pnpm new:component use-debounce hooks                    # also blocks, components, lib, themes, styles
pnpm new:component date-picker ui ark --category inputs  # a third argument picks the base
pnpm new:component hitbox styles                         # Tailwind utilities, CSS only
```

An item is a folder under `packages/registry/src/<base>/<kind>/` with an `item.ts`. `registry.json` is built from it into `dist/`, so never write that file by hand.

A base is the primitive library the item is built on, such as `reka` ([ADR-0007](docs/adr/0007-registry-bases.md)). Hooks, lib, styles and themes that use none go in `shared`, which is the default for those kinds. If an item needs no primitive, make it `shared`, so every base can use it: a Tailwind utility such as `hitbox` is a `styles` item with only a `.css` file of `@utility` rules ([ADR-0008](docs/adr/0008-categories-and-families.md)). Item names are unique inside a base. An item is published at `/r/<base>/<name>.json`, or `/r/<name>.json` in `shared`.

To add a base, create `src/<base>/`, add the library to `packages/registry/package.json` with `catalog:`, and add the folder name to `REGISTRY_BASES` in `apps/docs/nuxt.config.ts`.

- The build reads the files, `dependencies` and `registryDependencies` from the folder and its imports. List only extras in `item.ts`.
- `description` has 40 to 160 characters.
- A `ui`, `blocks` or `components` item names exactly one category in `categories`, from `packages/registry/scripts/categories.ts`. The category decides the docs section, and that section must hold the item's type. Hooks, lib and styles may name one.
- `meta.docs` holds `whenToUse`, `avoid`, `anatomy`, `dataAttributes` and `a11y`. Agents read `whenToUse` and `avoid` to choose an item.
- Comment each prop, event, slot and exported type where you declare it. The build reads the API from the source ([ADR-0010](docs/adr/0010-generated-api-and-mcp.md)).
- A `ui` item with a `useX.ts` or `context.ts` needs `a11y.keys`.
- A `ui`, `blocks`, `components` or `styles` item needs a demo in its own `examples/` folder.
- Keep `useX.ts` and `context.ts` free of classes and `cn()`.
- Import npm packages that are listed in `packages/registry/package.json`.

`pnpm --filter @sulaf/registry check` enforces these rules and the ones below.

## Item files

- Give every file in one folder the same `type`. The CLI chooses the install folder from the file's type.
- Put at least two files in every item folder. For a hook, add an `index.ts`.
- Make a shared hook or lib its own item, and name it in `registryDependencies`.
- Sibling imports such as `../github-stars` are fine. The build adds that item to `registryDependencies`.
- An item imports items of its own base and of `shared`, such as `../../../shared/hooks/use-github`. A `shared` item imports no other base.

## Dependencies

- To name a Sulaf item that you do not import, write `@sulaf/<id>`: `@sulaf/reka/<name>`, or `@sulaf/<name>` for a shared item. The build turns it into an absolute URL.
- A bare name such as `button` means the upstream shadcn-vue component.
- Do not pin versions. A pin replaces the user's own range.

## Icons

Write Lucide icons. `shadcn-vue add` swaps them for the user's `iconLibrary` ([ADR-0004](docs/adr/0004-icons.md)).

```vue
<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
</script>

<template>
  <CheckIcon class="size-4" />
</template>
```

- Use an icon only as a template tag. Do not pass it through script, `:is` or a `.ts` file, because those references are not renamed.
- Use only icons in `packages/registry/scripts/icon-map.json`. Others keep their Lucide name and break the install.
- `pnpm dev` refreshes the map from shadcn-vue. To refresh it alone, run `pnpm icons:sync`.

## Styling

### Tokens

Use only the standard shadcn tokens: `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive` (each with `-foreground` where it exists), `border`, `input`, `ring`, `chart-*`, `sidebar-*` and `radius` ([ADR-0005](docs/adr/0005-tokens-and-rtl.md)).

- Write token utilities such as `bg-primary`, `text-muted-foreground` and `rounded-md`. No palette colours such as `bg-zinc-900`.
- Do not use `dark:` for a colour that a token can express.
- Do not copy preset-specific classes from upstream components. Write plain Tailwind.
- A component may add CSS variables. It must not change existing tokens.
- Ship a token that upstream does not have with the item, and map it for Tailwind:

```ts
cssVars: {
  light: { success: "oklch(0.62 0.17 150)" },
  dark: { success: "oklch(0.72 0.17 150)" },
  theme: { "color-success": "var(--success)" },
},
```

### Parts

- Write variants with `cva` and merge classes with `cn()`. Use upstream's prop names, `variant` and `size`.
- Style state through data attributes such as `data-[state=open]:`, and document them for each part.
- Give every part `data-slot="<item>-<part>"`, and the root `data-slot="<item>"`.

### CSS and animations

- Put custom CSS in the item's `css`. A `.css` file beside the component is folded into it.
- An animation needs both the `@keyframes` in `css` and an `--animate-*` entry in `cssVars.theme`.
- Do not add `tailwind.config` entries.

### Themes and fonts

- A theme is a `registry:theme` item with only `cssVars`, such as `theme-blue`. Do not copy a component per theme.
- Ship a font as a `registry:theme` item with `dependencies`, a `css` `@import` and `cssVars.theme`.
- Do not use `registry:font` or `registry:base`.

## Right to left

Write logical properties, so users do not need `shadcn-vue migrate rtl`.

| Instead of                 | Write                                 |
| -------------------------- | ------------------------------------- |
| `ml-*`, `mr-*`             | `ms-*`, `me-*`                        |
| `pl-*`, `pr-*`             | `ps-*`, `pe-*`                        |
| `left-*`, `right-*`        | `start-*`, `end-*`                    |
| `text-left`, `text-right`  | `text-start`, `text-end`              |
| `border-l`, `border-r`     | `border-s`, `border-e`                |
| `rounded-l`, `rounded-r`   | `rounded-s`, `rounded-e`              |
| `space-x-*`                | `gap-*`, or add `rtl:space-x-reverse` |
| a chevron pointing forward | add `rtl:rotate-180`                  |

- In custom keyboard handling, swap ArrowLeft and ArrowRight in RTL.
- Pass direction to Reka with a `dir` prop or `ConfigProvider`.
- Put `dir="ltr"` on values that always read left to right, such as hex codes.
- Mark a deliberate physical class with `rtl-ok` in a comment.
- Check each demo with `dir="rtl"` on `<html>`.

## Primitives and agent files

- Use Reka's `Primitive`, `Presence`, `VisuallyHidden` and `ConfigProvider`.
- Ship agent guidance as `skills/sulaf`, not as registry items.

## Before you open a pull request

```bash
pnpm check   # format, lint, workspace guards and the registry rules
pnpm typecheck
pnpm test
```

A component, block, hook, lib or style item also needs a docs page with `item: <name>` and `::install-tabs`. See [Docs pages](#docs-pages) for where it goes. A new item needs a spec beside its files, with at least one behaviour test. Components that portal (dialogs, popovers) need `attachTo: document.body`.

## Docs pages

`packages/registry/scripts/categories.ts` is the one place that shapes the docs: the sections, their order, title and icon, the item types each holds, and the categories in each, in order. The header links, the sidebar and the section pages follow it. Pages live in `apps/docs/content/docs/<section>/`. The sidebar shows each section with a count, each category as a heading with a count, and each family as one entry with its number of variants ([ADR-0008](docs/adr/0008-categories-and-families.md)).

```text
components/
  index.md                  the section page
  inputs/
    mask-input.md           item: reka/mask-input, categories: ["inputs"]
    button/                 a family: several items shown as one entry
      index.md              overview, no item
      magnetic-button.md
      stateful-button.md
```

- Components (`ui`, `components`) and blocks go in a category folder. Composables (hooks) and utilities (lib, styles) may.
- Section and category folders are named by their slug, with no `NN.` prefix and no `.navigation.yml`: the config sets the order and titles.
- The page sits in the folder of its item's category.
- Optional parts of one component, such as the menus of `data-grid`, have no page of their own. They share its page: install them there with `:::install-tabs{compact item="reka/<name>"}`.
- A family sits in a category. It has an `index.md` overview and two or more item pages.
- Every category in `categories.ts` has a folder. An empty one holds only an `index.md` with `soon: true`, which the sidebar shows as "Coming soon". `pnpm docs:sync` writes it. Remove `soon` when its first item lands.
- Categories collapse in the sidebar. They start closed, and the category of the open page always opens.
- Links to other pages use their full path, such as `/docs/components/inputs/mask-input`. A page that moves keeps its old flat URL as a redirect.
- `::api-reference{item="<id>"}` writes the whole API of an item from its source, and `::package-exports{item="<id>"}` only the import list. Every page needs `::api-reference`, and the check fails on a prop, event, slot, model or exposed table written by hand. Put descriptions in comments on the declaration.
- An item stylesheet is `@import`ed in `apps/docs/app/assets/css/main.css`.

`pnpm --filter @sulaf/docs check` enforces these rules. To add a category or a section, edit `categories.ts` and run `pnpm docs:sync`. Add one together with its first item, not before. There is no section for blocks yet: the first block adds `blocks: { title: "Blocks", types: ["registry:block"], categories: { forms: "Forms" } }`. The sync only adds files; it never changes or deletes one.

## Updating dependencies

Renovate opens grouped pull requests (`renovate.json`). To do a bump by hand, follow [ADR-0009](docs/adr/0009-dependency-updates.md): preview with `pnpm exec taze patch -r`, write with `-w`, then gate and commit, one level at a time (patch, minor, each major, then pins such as `cn` and the Nuxt modules with `-l --include <name>`). Do not run `pnpm up -r -L`.

Do not take a new `zod` major in the main catalog, because `@vee-validate/zod` needs zod 3. The docs app and the registry use zod 4, from the `docs` catalog, because the MCP toolkit and `z.creditCard()` need it. Bump `shadcn-vue` on its own, as below.

### Bumping shadcn-vue

This bump changes what users get.

1. Move the catalog range to the current version. Run `pnpm install`, then update the chunk bindings in `packages/transforms/src/shadcn-cli-runtime.ts`.
2. Run `init` with the new version in a scratch Nuxt app and a scratch Vite app. Check `components.json` and the CSS tokens for changed defaults.
3. Run `pnpm ui:sync`, then `pnpm exec oxlint packages/ui --fix` and `pnpm exec oxfmt packages/ui`. Review `git diff packages/ui`: it is the upstream changelog.
4. Run `pnpm typecheck` and `pnpm test`, then build the docs. Fix what breaks.
5. Check the items that build on an upstream component (a bare name in `registryDependencies`).
6. Install the items into the scratch apps. Re-run the spikes in [ADR-0003](docs/adr/0003-cli-behaviour.md), at least S1 to S3, and record what changed.

### Bumping Vue

Change one line in the catalog, then run the full pipeline. `@vue/compiler-dom` and `@vue/compiler-sfc` move with it. If `check-vue-unique` fails, run `pnpm why vue -r` to find the package that brings a second copy, and add an `overrides` entry.

### Shared primitives

Do not edit `packages/ui/src/components/ui` by hand. The `UI drift` workflow syncs from upstream every week and fails if anything changes. That means a hand edit or an upstream change. To customise a primitive, wrap it in the app or item that needs it.

## Deploying

The registry ships inside the docs deployment, at `/r/*`. Item dependencies are absolute URLs, so **every environment builds with its own `SULAF_REGISTRY_URL`** (for production, `https://sulaf-qzfg8h.cranl.net/r`). Never copy JSON from one environment to another.
