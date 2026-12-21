# ADR-0003: What the shadcn-vue CLI does with Sulaf items

## Status

Accepted

## Date

2026-12-13

## Context

Sulaf ships source files that the `shadcn-vue` CLI installs into other projects. These spikes record what the current **shadcn-vue** CLI does with them. The blocks below were first run on an earlier release, so run one again before you rely on it. Installs used throwaway items in copies of the e2e Nuxt fixture (and a small Vite project for S9).

The rules that follow from this record are in [`CONTRIBUTING.md`](../../CONTRIBUTING.md). Run the affected spikes again when `shadcn-vue` is updated.

## S0: Do `@sulaf/ui/*` aliases work with `add`, and does `build --output` work?

- What I did: ran `add accordion empty alert-dialog` in a copy of `packages/ui`; staged the registry with `build registry.json --output ../r`.
- What happened: files landed in `src/components/ui/`, and imports used `@sulaf/ui/...` with single quotes. `catalog:` entries in `package.json` were unchanged. `build --output` worked.
- Decision: keep the `@sulaf/ui/*` aliases. No normalize step is needed after `add`; run the formatter.

## S1: Where do third-party files land, and are imports rewritten?

- What I did: installed items with `registry:ui`, `component`, `hook` and `lib` files that import `@sulaf/ui`, a sibling item (`../hello-world`) and local helpers; repeated with custom aliases.
- What happened:
  - `@sulaf/ui/*` and sibling imports became the project's own aliases, including custom ones such as `@/ui-kit`.
  - The CLI picks the folder from the **file's** `type`. A helper typed `registry:hook` beside a component moved to `composables/`, so the component's `./useX` import broke.
  - Files are placed relative to a "common root" computed over **every file in the same `add`**. An item mixing `src/ui/` with `src/hooks/` installed to `composables/src/hooks/...` while its import pointed to `composables/...`.
  - The same happens to a one-file hook installed with other items. In the current repo, `pnpm e2e` installs `use-is-mac` to `app/composables/src/hooks/use-is-mac/useIsMac.ts`. Installed alone it lands at `app/composables/use-is-mac/useIsMac.ts`. Fixed after this spike: `use-is-mac` and `github-stars-nuxt` now ship an `index.ts`.
  - Giving each hook folder a second file (`index.ts`) gave the right path alone, in a batch, and with a custom `composables` alias.
- Decision: sibling imports are allowed. Every file in one folder has the same `type`, every item folder has at least two files, and shared hooks or libs are their own items.

## S2: Does the CLI transform `IconPlaceholder`?

- What I did: installed items using `IconPlaceholder` and items importing from `@lucide/vue`, with `iconLibrary` set to `lucide`, `tabler` and `hugeicons`.
- What happened: `IconPlaceholder` was left untouched. `@lucide/vue` named imports were rewritten to the project's library, along with matching template tags and the dependency. References in script or `.ts` files (`:is="dynamic"`, `{ next: ChevronRightIcon }`) kept the old name, so the code broke.
- Decision: no per-library build. Import icons from `@lucide/vue` and use them only as template tags.

## S3: Theme and style items

- What I did: installed `registry:theme`, `registry:style` and `registry:component` items carrying `cssVars` or `css`, with and without flags, twice each.
- What happened:
  - Theme: the CLI asks `Continue? (y/N)`. With no terminal it installs nothing and exits 0. With `--yes` it replaces the user's `--primary` without further warning. New variables go to `@theme inline`, `:root` and `.dark`.
  - Style with `cssVars`: replaces `--primary` only with `--overwrite`.
  - Component with `cssVars`: adds new variables and never replaces existing ones.
  - `@layer base` CSS was not duplicated on a second run. Installing `border-beam` twice duplicated its `@property` block.
- Decision: component items never set existing tokens. A theme is a separate item that the user installs on purpose.

## S4: Fonts and `registry:base`

- What I did: read the schema; installed a `registry:font` item and a `registry:theme` fallback; ran `init --font`.
- What happened: the schema lists `registry:font` and `registry:base`. The font item added its dependency but wrote no CSS. The fallback (`dependencies` + `@import` + `cssVars.theme.font-sans`) worked. `init --font geist` is rejected although `--help` lists it; `geist-sans` is accepted, imports Geist from Google Fonts, and set no `--font-sans` with the `vega` style.
- Decision: ship fonts as `registry:theme` with the fallback shape. Do not use `registry:font` or `registry:base`.

## S5: Namespaces and Sulaf-to-Sulaf dependencies

- What I did: added `@sulaf/hello-world`; then items depending on a namespaced name, an absolute URL and a bare name.
- What happened: the namespace install worked. `@sulaf/...` in `registryDependencies` works only if the user registered `@sulaf`. An absolute URL always works. A bare name is looked up on shadcn-vue.com and fails. `github-stars-nuxt` cannot be installed locally because it points at `https://sulaf.dev`.
- Decision: Sulaf dependencies are absolute URLs; bare names mean upstream shadcn-vue components.

## S6: Version-pinned dependencies

- What I did: installed `clsx@2.1.1` into a project with and without `clsx: ^2.0.0`.
- What happened: `package.json` ended with `"clsx": "2.1.1"` both times. The pin replaced the user's range.
- Decision: no pins unless an item needs an exact version.

## S7: Presets

- What I did: added `hello-world`, `border-beam`, `github-stars` and `color-picker` to a `reka-nova` project; screenshots in light, dark and RTL.
- What happened: all installed and rendered. Light and dark looked right. In RTL the colour picker popover content was not mirrored and ran past the trigger's edge.
- Decision: e2e should cover the default style and `reka-nova`. Check the RTL popover before claiming RTL support.

## S8: What does `init` generate, and which commands exist?

- What I did: ran `init` and `--help`.
- What happened: `init` writes `components.json`, the CSS file and `lib/utils.ts`, and installs dependencies, including a newer `shadcn-vue` (2.9.0) with a preset. Commands: `init|create`, `add`, `apply`, `diff`, `docs`, `view`, `search|list`, `migrate`, `info`, `build`, `mcp`. No earlier record of this was found in `docs/`.
- Decision: document commands with the current version (`shadcn-vue@latest`).

## S9: `Primitive`, `asChild` and Reka's utilities

- What I did: installed an item built on `Primitive` in Nuxt and Vite; typechecked; rendered it on the server.
- What happened: `as-child` produced `<a data-slot="s9" class="x" data-extra="1" href="#">link</a>`. No type errors came from the item. `reka-ui` exports `Primitive`, `Presence`, `VisuallyHidden` and `ConfigProvider`.
- Decision: use Reka's utilities. Sulaf ships no utility items of its own for these.

## S10: Can `registry:file` write at the project root?

- What I did: installed `.mdc`, `AGENTS.md` and `SKILL.md` targets under `~/`.
- What happened: `~/` is the project root. A `.mdc` file fails the whole `add` with a parse error, even as plain text. `.md` files are written unchanged but with a `Failed to transform imports` warning. For an existing, different file the CLI asks `(y/N)`, also with `--yes`; with no terminal it keeps the file. `--overwrite` replaces it without asking. Answering `y` in a terminal was not tested.
- Decision: do not ship agent rules as registry items. Ship them as a skill.

## S11: Search and MCP against `@sulaf`

- What I did: ran `search`, `view`, `mcp init --client claude`, and called the MCP server over JSON-RPC (not through an agent).
- What happened: `search` reads `registry.json` next to the items, including a nested `/r/lucide/` path; without it, `search` fails and `view` still works. `mcp init` exists; it writes `npx shadcn-vue@latest mcp` (unpinned) and adds `shadcn-vue ^2.9.0` to the project. The server lists all `@sulaf` items. Its list and search results print `Add command: [object Promise]`; `get_add_command_for_items` is correct.
- Decision: Sulaf needs no `mcp` command of its own. Document `shadcn-vue mcp init`.

## S12: Agent files in the reference projects

- What I did: read `skills/shadcn-vue` and `docs/superpowers/specs` in `unovue/shadcn-vue` and the rules in `sadmann7/diceui`; ran `skills add <local path>`.
- What happened: shadcn-vue has `SKILL.md` (248 lines, frontmatter `name`, `description`, `user-invocable`, `allowed-tools`) with `cli.md`, `customization.md`, `mcp.md` and `rules/*.md`. DiceUI has a short `AGENTS.md` and `.mdc` rules (`description`, `globs`, `alwaysApply`). `skills add` installs into `.agents/skills` with a link in `.claude/skills`. It also found a skill under the source's `.agents/skills`. A GitHub source was not tested.
- Decision: `skills/sulaf/SKILL.md` plus `rules/*.md`, in this repo. Keep internal skills out of git.

## S13: `migrate icons` on installed files

- What I did: installed lucide items, committed, ran `migrate icons` to Tabler, diffed.
- What happened: it reads only `.js`, `.jsx`, `.ts` and `.tsx` under the `ui` folder. No `.vue` file and nothing in `components/` changed, one `.ts` file was rewritten, and `@lucide/vue` stayed. The result was not typechecked.
- Decision: do not recommend it. To switch libraries, change `iconLibrary` and run `add <item> --overwrite`.
