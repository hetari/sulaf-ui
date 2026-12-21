# ADR-0008: Categories, families and primitive-free utilities

## Status

Accepted

## Date

2026-12-18

## Context

The registry is planned to grow past 300 items. With one flat list per docs section, the sidebar is a long alphabetical column. Some items are kinds of one thing, such as several buttons, and should be found together.

[beui-vue](https://github.com/stickerwu/beui-vue) shows each section with a count, and folds the variants of one component (Button: base, stateful, magnetic, metallic) into one entry with a count. It keeps this in a hand-written TypeScript registry.

Hitbox was a `reka/components` item: a Reka `Primitive` that added an `::after` box. A user on another base, or on none, had to install Reka UI to get a CSS trick.

## Decision

- **Categories:** a fixed list in `packages/registry/scripts/categories.ts`. A `ui`, `components` or `blocks` item names exactly one in `categories`. Hooks, lib and styles may name one. The registry check rejects a missing or unknown category. `categories` is published in `registry.json` and `index.json`, so `shadcn-vue search` sees it.
- **One config shapes the docs:** `categories.ts` lists the sections in order, each with a title, an icon, the item types it holds and its categories in order. The header links, the pinned section links, the sidebar and the section pages all follow it, and a category's section comes from the config, so moving `ai` into its own section is an edit to that file. Pages sit in `content/docs/<section>/<category>/<item>.md`, with no `NN.` prefixes or `.navigation.yml`. Nuxt Content builds the tree, and `buildNavGroups` places its pages in the configured sections and categories, each with a count. A configured category or section with no folder yet still shows, as coming soon. `pnpm docs:sync` (run by `pnpm dev`) adds the missing section pages and coming-soon pages; it never changes or deletes a file.
- **Coming soon:** an empty category holds only an `index.md` with `soon: true`. The sidebar shows it with a Soon badge and a "Coming soon" link, and a section with only such categories gets the badge too. The lint asks for this overview on every empty category and asks to remove `soon` once the category has items. A category or section is added together with its first item, so the config holds no empty ones. There is no Blocks section until the first block.
- **Collapsing:** each category in the sidebar collapses. Categories start closed. The state lasts across pages, and the category of the open page opens.
- **Families:** a folder inside a category, with an `index.md` overview (no item) and two or more item pages. The sidebar shows it as one entry with its number of variants, and lists the variants under it while one of them is open. The count of a section or category counts a family once.
- **Sections** say which item types they hold. A type held only by sections with categories (ui, components, blocks) must name a category; the registry check also asks that the category's section holds the item's type.
- **Lint:** `apps/docs/scripts/check-pages.ts` checks that the section and category folders are exactly those in the config, that each page sits in its item's section and category folder, the family shape, that `/docs/...` links go to pages that exist, and that item stylesheets are imported by the docs.
- **Old URLs:** a page in a category folder keeps its flat URL (`/docs/components/mask-input`) as a 301 redirect, built from the content folders in `nuxt.config.ts`.
- **Primitive-free utilities:** an item that needs no primitive goes in `shared`. Hitbox is now `shared/styles/hitbox`: one `.css` file of Tailwind `@utility` rules (`hitbox`, `hitbox-lg`, `hitbox-x`, `hitbox-debug`, …), published as the item's `css`. Its id is `hitbox`.

## Alternatives

- **Categories in `item.ts` only, flat docs folders:** rejected. The sidebar would depend on a registry build, and a page's place would not be visible in the file tree.
- **Category folders in `packages/registry/src`:** rejected. Every script and the CLI install rules read the kind from `src/<base>/<kind>/<name>/` (ADR-0003, ADR-0007).
- **Hitbox as a `cva` function or a Vue component without Reka:** rejected. The function needs a class and a style bound together. The component loses `as-child` and adds a wrapper.

## Consequences

- Component URLs moved to `/docs/components/<category>/<name>`. The old ones redirect.
- `/r/reka/hitbox.json` is gone. Hitbox is `/r/hitbox.json` (`add @sulaf/hitbox`), and it is classes, not a `<Hitbox>` component.
- A new category or section is a change to `categories.ts` and a `pnpm docs:sync`.
- Unverified: how the CLI writes a `registry:style` item whose only content is `css` with `@utility` blocks. Re-run ADR-0003 S3 with `hitbox` before a release.
