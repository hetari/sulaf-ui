# Upstream Template

This documentation app is adopted from [hetari/shadcn-docs-template](https://github.com/hetari/shadcn-docs-template).

- **Repository**: [github.com/hetari/shadcn-docs-template](https://github.com/hetari/shadcn-docs-template)
- **Tracked Branch**: `main`
- **Last Synced Commit**: [`fe138a2c1d5cb99da508bff8c94a2c71d2a92e2e`](https://github.com/hetari/shadcn-docs-template/commit/fe138a2c1d5cb99da508bff8c94a2c71d2a92e2e)
- **Last Sync Date**: 2026-11-24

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
git log fe138a2..FETCH_HEAD --oneline

# View actual code differences
git diff fe138a2..FETCH_HEAD
```

### 3. Apply changes into `apps/docs`

```bash
# Apply new commits as patches scoped to apps/docs
git format-patch fe138a2..FETCH_HEAD --stdout | git apply --directory=apps/docs -
```

### 4. Update this file

After applying updates and verifying everything builds (`pnpm docs:build`), update the **Last Synced Commit** hash above to the new upstream HEAD (`git rev-parse FETCH_HEAD`).

---

## Sulaf Customizations (Do not overwrite)

- **Primitives**: UI primitives live in `@sulaf/ui` (under `packages/ui`), not inside `apps/docs`.
- **Registry**: Component previews and examples are sourced from `@sulaf/registry`.
- **Styling**: Global styles and theme tokens are centralized in the monorepo root and UI package.
