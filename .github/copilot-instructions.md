<!-- generated from AGENTS.md; do not edit -->

# Sulaf hard rules

1. Never edit `packages/ui/src/components/ui/**` by hand. Run `pnpm ui:add <name>`; to change a primitive, wrap it in the item or app that needs it.
2. Registry items import only `@sulaf/ui/components/ui/<name>`, `@sulaf/ui/lib/utils`, files of their own folder or a sibling item of their own base or `shared` by relative path, and npm packages listed in `packages/registry/package.json`. Never `@/...`.
3. Hooks and scripts never generate or rewrite files under `src/`. Registry output goes to `packages/registry/dist` (gitignored).
4. Icons: import from `@lucide/vue`, use them only as template tags, and only those in `packages/registry/scripts/icon-map.json`.
5. Colors: semantic tokens only (`bg-primary`, `text-muted-foreground`). RTL: logical utilities (`ms-2`, `text-start`), never `ml-2` or `text-left`.
6. Headless files (`use*.ts`, `context.ts`) contain no class strings.

See AGENTS.md for commands and layout.
