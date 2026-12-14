---
name: sulaf
description: Use when the project has a components.json with an @sulaf registry, or the user asks to add, find or compose Sulaf components or hooks in a Vue or Nuxt project.
---

# Sulaf registry skill

1. **Read the project first.** Run `npx shadcn-vue@latest info --json`. Read the framework, aliases, icon library and installed components. Do not assume Nuxt or Vite.
2. **Look before you write.** If `components.json` has no `@sulaf` registry, [register it](rules/install.md) first. Run `npx shadcn-vue@latest search @sulaf -q "<need>"`, then `npx shadcn-vue@latest view @sulaf/<name>`. Prefer an existing item over new code.
3. **Install with the CLI**, never by pasting files: `npx shadcn-vue@latest add @sulaf/<name>`.
4. **Use the project's primitives.** Sulaf items build on shadcn-vue components such as `button` and `popover`. Do not write them again.
5. **Do not edit installed primitives** to change a Sulaf item. Wrap the item instead.
6. After installing, run the project's typecheck.

Read [install](rules/install.md), [icons](rules/icons.md) and [theming and RTL](rules/theming.md) when they apply. The item list is in [items.md](items.md).
