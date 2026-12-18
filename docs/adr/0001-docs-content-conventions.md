# ADR-0001: Documentation content conventions

## Status

Accepted

## Date

2025-11-27

## Context

Sulaf ships registry components as copy-paste source. Consumers need installation paths, live examples, and API tables that stay aligned with `packages/registry`. The docs app (`apps/docs`) is a Nuxt Content site derived from [shadcn-docs-template](https://github.com/hetari/shadcn-docs-template), while earlier Sulaf docs lived under `apps/www/content/docs` in the deprecated monorepo.

We need one consistent pattern for new component pages so sidebar navigation, search, and `ComponentsList` stay predictable.

## Decision

1. **Content root:** `apps/docs/content/docs/`. `00.getting-started/` is numbered; registry sections (`components/`, `blocks/`, …) are not, since `packages/registry/scripts/categories.ts` sets their order (ADR-0008).
2. **Per-page frontmatter:** `title`, `description`, and for registry items `new: true`, `component: true`, optional `links` (library → name → URL, every library doc the item is built on).
3. **Section nav:** `.navigation.yml` (`title`, Lucide `icon`) for folders outside the config, such as `00.getting-started/`. Registry sections and categories take theirs from `categories.ts`.
4. **Component hub:** `components/index.md` with `::components-list` (auto grid from the Components sidebar group).
5. **Live previews & examples:** Every example in the docs must use `::component-preview` with a live registry demo (`packages/registry/src/<base>/<kind>/<component>/examples/<example>.vue`) referenced by `name` (`<component>/<example>` without `.vue`) so users can see the code and preview at the same time. Never show an example as a standalone code block without a demo, and do not append redundant markdown code blocks below `::component-preview` since it already embeds the source. The docs app auto-registers registry `*.vue` components and auto-imports `numberFormatters` from sliding-number — demos avoid manual imports like Border Beam.
6. **Installation blocks:** `::code-tabs` with CLI (`<NUXT_PUBLIC_REGISTRY_URL>/{name}.json` or `@sulaf/{name}`; write the placeholder, the build fills it in) and Manual (`::steps` + `::manual-install{folder="..."}`).
7. **Component page section order:** preview → Installation → Layout (components only) → API Reference → Examples → Accessibility → RTL. No Usage section: the preview and the layout cover it.
8. **Live preview chrome:** `::component-preview` supports `hideCode: true` to start with source collapsed behind **View code**; expanded panels use copy buttons and `no-scrollbar` code (see `ComponentPreviewTabs.vue`).
9. **Registry is source of truth** for props, dependencies, and file lists; docs are updated when an `item.ts` or component API changes.

## Alternatives considered

### Docusaurus or VitePress-only docs

- Pros: Familiar to some teams
- Cons: Would diverge from the existing Nuxt + MDC stack and duplicate preview plumbing already wired to `@sulaf/registry`

### Inline docs only in README per component

- Pros: Low ceremony
- Cons: No live previews, poor discoverability, no shared install/tab UX

## Consequences

- Adding a registry component requires: an `item.ts`, at least one demo under the item's `examples/`, and a `.md` named after the item in its category folder, `components/<category>/` (no number prefix; ADR-0008).
- Docs builds depend on importing registry source (including `?raw` for manual install); SSR/build issues in registry packages affect the docs app.
- Agents and contributors should read this ADR before inventing a second docs layout.
