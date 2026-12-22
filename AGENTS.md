# Sulaf: agent instructions

Sulaf is a shadcn-vue registry: a pnpm monorepo with the registry, a shared UI package and a Nuxt docs site.

## Hard rules

1. Never edit `packages/ui/src/components/ui/**` by hand. Run `pnpm ui:add <name>`; to change a primitive, wrap it in the item or app that needs it.
2. Registry items import only `@sulaf/ui/components/ui/<name>`, `@sulaf/ui/lib/utils`, files of their own folder or a sibling item of their own base or `shared` by relative path, and npm packages listed in `packages/registry/package.json`. Never `@/...`.
3. Hooks and scripts never generate or rewrite files under `src/`. Registry output goes to `packages/registry/dist` (gitignored).
4. Icons: import from `@lucide/vue`, use them only as template tags, and only those in `packages/registry/scripts/icon-map.json`.
5. Colors: semantic tokens only (`bg-primary`, `text-muted-foreground`). RTL: logical utilities (`ms-2`, `text-start`), never `ml-2` or `text-left`.
6. Headless files (`use*.ts`, `context.ts`) contain no class strings.

## Commands

- `pnpm dev`: docs site and registry watcher; refreshes the icon map and generated files first.
- `pnpm check`: everything CI runs: dedupe, build, skill references, format, lint, workspace guards, registry rules, docs pages, agent files, typecheck and tests.
- `pnpm typecheck`, `pnpm test`: one of those on its own.
- `pnpm new:component <name> [ui|blocks|components|hooks|lib|themes|styles] [base] [--category <slug>]`: scaffold an item.
- `pnpm build`: build the registry and the docs.
- `pnpm ui:add <name>` and `pnpm ui:sync`: take primitives from upstream.
- `pnpm agents:sync`: regenerate the rule files from this file.
- `pnpm skill:sync`: copy the item list and `design/DESIGN.md` into the skills, after `pnpm build`.

## Where things live

- Items: `packages/registry/src/<base>/{ui,blocks,components,hooks,lib,themes,styles}/<name>/`. A base is a primitive library (`reka`); items that need none go in `shared` (a Tailwind utility is a `styles` item with only a `.css` file).
- Sections and categories: `packages/registry/scripts/categories.ts`, the one place that sets the docs sections, their categories, titles and order. An item sets its category in `categories`, and its page sits in `content/docs/<section>/<category>/`. After changing it, run `pnpm docs:sync` (also run by `pnpm dev`) to add missing folders and coming-soon pages. A family is a folder in a category with an `index.md` and two or more item pages.
- Demos: `examples/` inside the item's folder
- Docs pages: `apps/docs/content/docs/`
- MCP server for users: `apps/docs/server/mcp/`. It reads `packages/registry/dist/docs`, which the registry build writes from the source: comment each prop, event and slot where you declare it.
- Decisions: `docs/adr/`. Full rules: `CONTRIBUTING.md`.

## Before you finish

Run `pnpm check`.
Commit format: `type(scope): description`, where the scope is the item or package name, `docs` or `shared`.
