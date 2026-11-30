# Upstream Template

This documentation app is adopted from [hetari/shadcn-docs-template](https://github.com/hetari/shadcn-docs-template).

- **Repository**: [github.com/hetari/shadcn-docs-template](https://github.com/hetari/shadcn-docs-template)
- **Tracked Branch**: `main`
- **Last Synced Commit**: [`6ced85e75979c4624dffbdcdc01c870b70a14dca`](https://github.com/hetari/shadcn-docs-template/commit/6ced85e75979c4624dffbdcdc01c870b70a14dca)
- **Last Sync Date**: 2026-11-30

---

## Syncing New Changes

Run these commands from the **repository root**:

### 1. Fetch latest changes

```bash
git fetch https://github.com/hetari/shadcn-docs-template.git main
```

### 2. See what changed since last sync

```bash
# View list of new commits
git log 6ced85e..FETCH_HEAD --oneline

# View actual code differences
git diff 6ced85e..FETCH_HEAD
```

### 3. Apply changes into `apps/docs`

Patches rarely apply cleanly because of monorepo customizations. Prefer a selective sync:

```bash
# Optional: try automatic patch apply (often needs manual fixes)
git format-patch 6ced85e..FETCH_HEAD --stdout | git apply --directory=apps/docs -
```

Compare against a local clone of the template and re-merge manually when patches fail.

### 4. Update this file

After applying updates and verifying everything builds (`pnpm --filter @sulaf/docs build`), update the **Last Synced Commit** hash above to the new upstream HEAD (`git rev-parse FETCH_HEAD`). Upstream documents monorepo adoption in [ADOPTERS.md](https://github.com/hetari/shadcn-docs-template/blob/main/ADOPTERS.md).

---

## Sulaf Customizations (Do not overwrite)

- **Package manager**: `pnpm` and workspace `catalog:` versions (not Bun).
- **Primitives**: UI primitives live in `@sulaf/ui` (under `packages/ui`), not inside `apps/docs`.
- **Registry**: Component previews and examples are sourced from `@sulaf/registry`.
- **Styling**: Global styles import `packages/ui` and scan `packages/ui` + `packages/registry` via `@source` in `main.css`.
- **Content DB**: `better-sqlite3` for Nuxt Content (template uses native SQLite for Bun).
- **Preview customize**: `usePreviewCustomize` globs include monorepo package paths under `packages/registry` and `packages/ui`.
- **Site config**: `app/lib/siteConfig.ts` is Sulaf-branded; do not replace with template defaults.
