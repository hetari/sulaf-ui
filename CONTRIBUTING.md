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

### Tokens

Use only the standard shadcn tokens: `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive` (each with `-foreground` where it exists), `border`, `input`, `ring`, `chart-*`, `sidebar-*` and `radius` ([ADR-0007](docs/adr/0007-tokens-and-rtl.md)).

- Write token utilities such as `bg-primary`, `text-muted-foreground` and `rounded-md`. No palette colours such as `bg-zinc-900`.
- Do not use `dark:` for a colour that a token can express.
- Do not copy preset-specific classes from upstream components. Write plain Tailwind.
- A component may add CSS variables. It must not change existing tokens.
- Ship a token that upstream does not have with the item, and map it for Tailwind:

```json
"cssVars": {
  "light": { "success": "oklch(0.62 0.17 150)" },
  "dark": { "success": "oklch(0.72 0.17 150)" },
  "theme": { "color-success": "var(--success)" }
}
```

### Parts

- Write variants with `cva` and merge classes with `cn()`. Use upstream's prop names, `variant` and `size`.
- Style state through data attributes such as `data-[state=open]:`, and document them for each part.
- Give every part `data-slot="<item>-<part>"`, and the root `data-slot="<item>"`.

### CSS and animations

- Put custom CSS in the item's `css`. A `.css` file beside the component is folded into it.
- An animation needs both the `@keyframes` in `css` and an `--animate-*` entry in `cssVars.theme`.
- Do not add `tailwind.config` entries.

### Themes and fonts

- A theme is a `registry:theme` item with only `cssVars`, such as `theme-blue`. Do not copy a component per theme.
- Ship a font as a `registry:theme` item with `dependencies`, a `css` `@import` and `cssVars.theme`.
- Do not use `registry:font` or `registry:base`.

## Right to left

Write logical properties, so users do not need `shadcn-vue migrate rtl`.

| Instead of                 | Write                                 |
| -------------------------- | ------------------------------------- |
| `ml-*`, `mr-*`             | `ms-*`, `me-*`                        |
| `pl-*`, `pr-*`             | `ps-*`, `pe-*`                        |
| `left-*`, `right-*`        | `start-*`, `end-*`                    |
| `text-left`, `text-right`  | `text-start`, `text-end`              |
| `border-l`, `border-r`     | `border-s`, `border-e`                |
| `rounded-l`, `rounded-r`   | `rounded-s`, `rounded-e`              |
| `space-x-*`                | `gap-*`, or add `rtl:space-x-reverse` |
| a chevron pointing forward | add `rtl:rotate-180`                  |

- In custom keyboard handling, swap ArrowLeft and ArrowRight in RTL.
- Pass direction to Reka with a `dir` prop or `ConfigProvider`.
- Put `dir="ltr"` on values that always read left to right, such as hex codes.
- Mark a deliberate physical class with `rtl-ok` in a comment.
- Check each demo with `dir="rtl"` on `<html>`.

## Primitives and agent files

- Use Reka's `Primitive`, `Presence`, `VisuallyHidden` and `ConfigProvider`.
- Ship agent guidance as `skills/sulaf`, not as registry items.

## Before you open a pull request

```bash
pnpm check
pnpm e2e
```
