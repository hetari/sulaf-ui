## What and why

## How it was checked

- [ ] `pnpm check && pnpm typecheck && pnpm test`
- [ ] `pnpm e2e` (if an item or the build changed)

## For a new or changed item

- [ ] Demo in `packages/registry/src/<base>/examples`
- [ ] Docs page with `item:` and `::install-tabs`
- [ ] Keyboard keys in `meta.docs.a11y`, if the item is interactive
- [ ] `pnpm build && pnpm skill:sync`, if a name or description changed
