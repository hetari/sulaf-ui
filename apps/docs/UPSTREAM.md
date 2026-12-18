# Upstream Template

This documentation app is adopted from [hetari/shadcn-docs-template](https://github.com/hetari/shadcn-docs-template).

- **Repository**: [github.com/hetari/shadcn-docs-template](https://github.com/hetari/shadcn-docs-template)
- **Tracked Branch**: `main`
- **Last Synced Commit**: [`ccdbbff5a4558db415210cdfdefda828f5faa521`](https://github.com/hetari/shadcn-docs-template/commit/ccdbbff5a4558db415210cdfdefda828f5faa521)
- **Last Sync Date**: 2025-12-03

---

## Sync policy

When syncing upstream into `apps/docs`, bring in **app plumbing** (preview, `sources` module, MDC components, server APIs). Do **not** replace Sulaf-owned marketing or documentation content.

### Never overwrite

Merge by hand if upstream changed the same file.

| Area          | Path                                                                                            |
| ------------- | ----------------------------------------------------------------------------------------------- |
| Landing       | `app/pages/index.vue` (Sulaf registry homepage—not the template stub)                           |
| All docs copy | `content/docs/**`                                                                               |
| Site & SEO    | `app/lib/siteConfig.ts`, `app/app.vue`                                                          |
| Monorepo      | `nuxt.config.ts`, `package.json`, `README.md`                                                   |
| Demos         | No `app/components/demo/` — demos live in `packages/registry/src/<base>/<kind>/<name>/examples` |

Also skip on sync: `**/__fixtures__/**`, `bun.lock`, template `eslint.config.mjs`, bulk `git apply`, or copying upstream `content/` wholesale.

### Content from template

Sulaf uses `content/docs/00.getting-started/`, then unnumbered registry sections (`components/`, `blocks/`, `composables/`, `utilities/`) ordered by `packages/registry/scripts/categories.ts`. Upstream uses `1.getting-started/`, `2.customization/`, `3.components/`, …

Do **not** replace Sulaf `content/**` on sync. Only port template meta-docs (MDC, ComponentPreview reference) into the matching Sulaf section **when explicitly requested**: map `2.*` / `3.*` → `02.*` / `03.*`, and use registry example names (`border-beam/basic`), not `app/components/demo`.

See [docs/adr/0001-docs-content-conventions.md](../../docs/adr/0001-docs-content-conventions.md) for Sulaf content layout.

---

## Syncing new changes

Run these commands from the **repository root**:

### 1. Fetch latest changes

```bash
git fetch https://github.com/hetari/shadcn-docs-template.git main
```

### 2. See what changed since last sync

```bash
# View list of new commits (use Last Synced Commit hash below)
git log 211d98a..FETCH_HEAD --oneline

# View actual code differences
git diff 211d98a..FETCH_HEAD
```

### 3. Apply changes into `apps/docs`

**Do not** run a blanket `git apply` or copy the whole template tree.

Preferred workflow:

1. `git fetch https://github.com/hetari/shadcn-docs-template.git main`
2. Run the selective sync script (honors the exclusions above):

```bash
SINCE_COMMIT=ccdbbff bash apps/docs/scripts/sync-from-template.sh FETCH_HEAD
```

3. Merge `nuxt.config.ts` — keep `sources`, `@sulaf/*` aliases, `better-sqlite3`, Sulaf `components` dirs.
4. Keep `@sulaf/ui` imports in app code; do not switch to template `@/components/ui` paths.
5. `pnpm --filter @sulaf/docs build`

Or merge file-by-file from `git diff $SINCE..FETCH_HEAD` using the same skip list as the script.

### 4. Update this file

After a successful build, set **Last Synced Commit** to upstream HEAD (`git rev-parse FETCH_HEAD`). Upstream adoption notes: [ADOPTERS.md](https://github.com/hetari/shadcn-docs-template/blob/main/ADOPTERS.md).

---

## Sulaf customizations (do not overwrite)

- **Package manager**: `pnpm` and workspace `catalog:` versions (not Bun).
- **Primitives**: UI primitives live in `@sulaf/ui` (`packages/ui`), not inside `apps/docs`.
- **Registry**: Component previews and examples from `@sulaf/registry` via `sources.demoRoots`.
- **Styling**: `assets/css/main.css` imports `packages/ui` and `@source` for `packages/ui` + `packages/registry`.
- **Content DB**: `better-sqlite3` for Nuxt Content (template uses native SQLite for Bun).
- **`sources` in `nuxt.config.ts`**: demo, UI, **componentRoots**, install roots, and specifier targets use `../../packages/...` (the repo `packages/` directory, two levels above `apps/docs`). Do not add `apps/docs/packages`. See [template ADOPTERS.md](https://github.com/hetari/shadcn-docs-template/blob/main/ADOPTERS.md).
- **Code tab scrolling**: `DocsCodeBlock.vue` uses docs-local `DocsCodeBlockContent.vue` + `DocsScrollArea.vue` (not `@sulaf/ui` `CodeBlockContent`) — see [template ADOPTERS.md](https://github.com/hetari/shadcn-docs-template/blob/main/ADOPTERS.md).
- **Site config**: `app/lib/siteConfig.ts` is Sulaf-branded.
