# ADR-0009: Updating dependencies with taze

## Status

Accepted

## Date

2026-12-18

## Context

All versions live in the `catalog:` of `pnpm-workspace.yaml`, so one line moves a package for every workspace. Renovate opens grouped pull requests (`renovate.json`), but a bump by hand is often faster: after a big feature, to catch up in one go, or when Renovate is behind.

`pnpm up -r -L` (the old advice in `CONTRIBUTING.md`) takes every package to the latest version at once, majors too, and gives no preview. A mistake is easy:

- A major of `zod` breaks `@vee-validate/zod`, which needs zod 3.
- `shadcn-vue` changes what users get, and changes `packages/ui` through `pnpm ui:sync`.
- Some entries are exact on purpose (`zod`, `cn`, `tinyglobby`, the `@nuxt/*` alphas). A range written over them hides a pin.
- `vue`, `@vue/compiler-*`, `reka-ui` and `nuxt` must move together, and a second copy of `vue` breaks the build (`check-vue-unique`).
- A version published minutes ago can be broken, or pulled.

[taze](https://github.com/antfu-collective/taze) (a root devDependency, run with `pnpm exec taze`, because `taze.config.ts` imports `defineConfig` from it) lists what is outdated and, with `-w`, writes the new ranges. It reads the pnpm catalog and every workspace `package.json` (`-r`), shows the kind of each bump (patch, minor, major), and does not install anything. That gives us a preview step and a way to move in small steps.

## Decision

Update in steps of one risk level, with a green gate between steps. Never write a bump and run the gate once at the end.

### Rules

1. **Start from a clean tree** on a new branch (`chore(deps): ...`). Run `pnpm install --frozen-lockfile && pnpm check && pnpm typecheck && pnpm test && pnpm build` first. If it is red before the bump, the bump will hide why.
2. **Preview, then write.** Always run taze without `-w` first and read the list.
3. **One level at a time:** patch, then minor, then each major on its own. Taze's mode is the level it allows, so `patch` never touches a minor.
4. **Wait for new releases.** Taze's `--maturity-period` skips versions that are less than N days old. Use `3`, as Renovate does (`minimumReleaseAge`).
5. **Pins move only on purpose.** Taze skips exact versions (`cn`, `tinyglobby`, the `@nuxt/*` alphas, `nuxt-shiki`, ...) unless it gets `-l` (`--include-locked`). So the patch, minor and major steps never touch a pin. A pin has its own step with `-l --include <name>` (below). The one package taze never moves is `zod`: it is `packageMode: "ignore"` in `taze.config.ts`.
6. **Install, then gate, then commit** after every step. One commit per step, so `git bisect` and a revert are cheap.
7. **A failing step is reverted, not patched.** `git restore pnpm-workspace.yaml '**/package.json' pnpm-lock.yaml` (only when the tree was clean before the step; otherwise revert just those hunks), then take that one package out of the step (`--exclude`) and note why in the commit or the PR.

### Procedure

```bash
git switch -c chore/deps
pnpm install --frozen-lockfile && pnpm check && pnpm typecheck && pnpm test && pnpm build

# 1. Patch (maturity period and request timeout come from taze.config.ts)
pnpm exec taze patch -r          # preview
pnpm exec taze patch -r -w       # write
pnpm install && pnpm dedupe
pnpm check && pnpm typecheck && pnpm test && pnpm build
git commit -am "chore(deps): update patch versions"

# 2. Minor: same commands with `minor`

# 3. Major: one package, or one group, at a time
pnpm exec taze major -r --include oxlint,oxlint-tsgolint,oxfmt -w
pnpm install && pnpm check && pnpm typecheck && pnpm test && pnpm build

# 4. Pins and Nuxt modules: see "Pins and packages with their own step"
pnpm exec taze latest -r -l --include nuxt,@nuxt/kit,@nuxt/content,@nuxt/image,@nuxt/fonts,@nuxtjs/color-mode,@vueuse/nuxt,nuxt-og-image,nuxt-llms,nuxt-shiki,@nuxt/a11y,@nuxt/hints   # preview
```

`pnpm exec taze -I -r` (interactive) is fine for choosing majors, with the same gate after it.

### Groups that move together

Use `--include` with the whole group, as in `renovate.json`:

| Group    | Packages                                                                                                                   |
| -------- | -------------------------------------------------------------------------------------------------------------------------- |
| Vue      | `vue`, `vue-tsc`, `vue-router`, `@vue/compiler-sfc`, `@vue/compiler-dom`, `@vue/test-utils`, `@vitejs/plugin-vue`          |
| Reka     | `reka-ui` (read its changelog: the registry forwards every prop and event)                                                 |
| Nuxt     | `nuxt`, `@nuxt/kit`, `@nuxt/content`, `@nuxt/image`, `@nuxtjs/color-mode`, `@vueuse/nuxt`, `nuxt-og-image`, `nuxt-llms`    |
| Tailwind | `tailwindcss`, `@tailwindcss/vite`, `@tailwindcss/typography`, `tw-animate-css`, `tailwind-merge`                          |
| Tooling  | `turbo`, `oxlint`, `oxlint-tsgolint`, `oxfmt`, `typescript`, `vitest`, `tsx`, `husky`, `nano-staged`, `@commitlint/*`      |
| Icons    | `@lucide/vue`: run `pnpm icons:sync` and `pnpm check` after it, because the icon map and the lint rule follow the icon set |

### shadcn-vue

`shadcn-vue` is not a pin: always use the current version, as a `^` range. It still has its own step, never in the same commit as another bump: `pnpm exec taze latest -r --include shadcn-vue -w`, then `pnpm install && pnpm ui:sync && pnpm fmt && pnpm lint:fix`, then "Bumping shadcn-vue" in `CONTRIBUTING.md` and the ADR-0003 spikes. `packages/transforms` reads minified exports from a hashed CLI file, so update `shadcn-cli-runtime.ts` in the same commit. `pnpm ui:sync` may change many files: review the diff, never edit them by hand. Exclude `shadcn-vue` from the patch and minor steps (`--exclude shadcn-vue`).

### Pins and packages with their own step

Pins are exact on purpose, so they are never in a patch, minor or major step. Preview with `pnpm exec taze latest -r -l --include <names>`, read the release notes, then add `-w`. Taze keeps a version exact when the old one was exact. Gate and commit each one on its own. A prerelease pin (`1.0.0-alpha.6`) can move to a stable version; taze shows it as a major.

- **`cn`, `tinyglobby`:** `-l --include cn` (or `tinyglobby`). Read the release notes first; both are used by scripts and registry code.
- **Nuxt and its modules:** `nuxt`, `@nuxt/kit` and `@nuxt/content` are ranges (`^`), so they move in the minor step. The exact ones (`@nuxt/image`, `@nuxt/fonts`, `@nuxtjs/color-mode`, `nuxt-shiki`, `@nuxt/a11y`, `@nuxt/hints`) move with `-l`. Do the group in one commit, after `nuxt` itself, and check the docs build and `pnpm dev` start without module warnings. Alphas may break between releases: bump them one at a time. **A new Nuxt release (`nuxt`, `@nuxt/content`, `@nuxt/image`, `@nuxt/fonts` or another module) is not only a version change.** Read its release notes and migration guide on the web (GitHub releases and nuxt.com), list what is new or deprecated, and move `apps/docs` to the new features and config in a separate commit after the bump (`chore(docs): adopt ...`), with the same gate. Do not adopt a feature that is experimental unless it fixes something real.
- **`zod`:** stays on 3 while `@vee-validate/zod` needs it. The docs app and the registry have zod 4 from the named catalog `docs`, because `@nuxtjs/mcp-toolkit` and `z.creditCard()` need it. When the main catalog moves to 4, remove the named one. Check the peer range of `@vee-validate/zod` before any change, then remove it from `packageMode` in `taze.config.ts` for that step only.
- **Registry runtime packages** (`packages/registry/package.json`, the ones items may import): a bump changes what users install. Read the changelog for breaking props and types, and check the affected items and their demos in the docs build.

### The gate

Every step must pass, in this order:

1. `pnpm install` finishes with no peer-dependency warning that is new.
2. `pnpm dedupe --check`. CI runs it, so run `pnpm dedupe` here and commit the result.
3. `pnpm guards` (inside `pnpm check`): `check-catalog` (no version outside the catalog), `check-vue-unique` (one copy of `vue`) and `check-boundaries`.
4. `pnpm fmt && pnpm lint:fix`, then `pnpm check && pnpm typecheck && pnpm test && pnpm build`. If the step moved `shadcn-vue`, run `pnpm ui:sync` first.
5. For Vue, Reka, Tailwind, Nuxt and `@lucide/vue`: open the docs build output and a few demos. A type check does not see a changed style or animation.
6. `git diff pnpm-workspace.yaml` is only what the step meant to change. A line that moved and is not in the preview is a mistake.

Do not use `-f`/`--force` or `--all` with taze, and use `-l` only with `--include`, and do not run `pnpm up -r -L`. Do not edit `pnpm-lock.yaml` by hand.

### Rollback

Each step is its own commit, so `git revert <sha>` undoes it. A bump that passes the gate but is wrong in use is also reverted, and the package is added to `packageMode: "ignore"` (or `--exclude`) with a comment that names the reason and the version that fixes it.

## Alternatives

- **Renovate only:** keeps working and stays on. It is slow for a catch-up, opens many pull requests, and cannot preview a whole bump in one place.
- **`pnpm up -r -L`:** rejected. It takes majors with no preview and no maturity wait, and it can rewrite exact pins.
- **`pnpm outdated -r` then edit by hand:** safe, but slow on 90 catalog entries, and it is easy to miss a group member.
- **taze with `-w` and one gate at the end:** rejected. If the gate fails, there are 30 changes and no way to tell which one broke it.

## Consequences

- `CONTRIBUTING.md` ("Updating dependencies") points here instead of `pnpm up -r -L`.
- `taze.config.ts` at the root holds `maturityPeriod: 3`, `requestTimeout` (the default 5 s times out on a slow network) and `packageMode: ignore` for `zod`. `taze` is in the root `devDependencies` and the catalog, so the config can import it.
- A catch-up takes several commits instead of one. That is the cost of knowing which bump broke the build.
- Verified on the first run: taze writes only version ranges in the `catalog:` block of `pnpm-workspace.yaml` (`catalogMode` and `cleanupUnusedCatalogs` are untouched), and `package.json` files keep `catalog:`. Still check `git diff` on each step.
