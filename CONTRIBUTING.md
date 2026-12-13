# Contributing to Sulaf

Draft. These rules come from [ADR-0003](docs/adr/0003-cli-behaviour.md), which records how `shadcn-vue` 2.8.2 behaves.

## Item files

- Give every file in one folder the same `type`. The CLI chooses the install folder from the file's type.
- Put at least two files in every item folder. For a hook, add an `index.ts`.
- Make a shared hook or lib its own item, and name it in `registryDependencies`.
- Sibling imports such as `../hello-world` are fine when the item is in `registryDependencies`.

## Dependencies

- Name another Sulaf item by its absolute URL: `https://sulaf.dev/r/<name>.json`.
- A bare name such as `button` means the upstream shadcn-vue component.
- Do not pin versions. A pin replaces the user's own range.

## Icons

Write Lucide icons. `shadcn-vue add` swaps them for the user's `iconLibrary` ([ADR-0006](docs/adr/0006-icons.md)).

```vue
<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
</script>

<template>
  <CheckIcon class="size-4" />
</template>
```

- Add `@lucide/vue` to the item's `dependencies`.
- Use an icon only as a template tag. Do not pass it through script, `:is` or a `.ts` file, because those references are not renamed.
- Use only icons in `packages/registry/scripts/icon-map.json`. Others keep their Lucide name and break the install.
- To refresh the map, download `https://shadcn-vue.com/r/icons/index.json` to that file.

`check-icons.spec.ts` enforces these rules.

## Styling

- A component may add CSS variables. It must not change existing tokens.
- Ship a theme or a font as a separate `registry:theme` item. For a font, use `dependencies`, a `css` `@import` and `cssVars.theme`.
- Do not use `registry:font` or `registry:base`.

## Primitives and agent files

- Use Reka's `Primitive`, `Presence`, `VisuallyHidden` and `ConfigProvider`.
- Ship agent guidance as `skills/sulaf`, not as registry items.

## Before you open a pull request

```bash
pnpm check
pnpm e2e
```
