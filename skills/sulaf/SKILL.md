---
name: sulaf
description: Use when the project has a components.json with an @sulaf registry, or the user asks to add, find or compose Sulaf components or hooks in a Vue or Nuxt project.
---

# Sulaf registry skill

1. **Read the project first.** Run `npx shadcn-vue@latest info --json`. Read the framework, aliases, icon library and installed components. Do not assume Nuxt or Vite.
2. **Use the MCP server if it is connected.** Call `search-items` with the need, then `get-item` for the exact props, events, slots and exports. Do not guess a name that it does not list. To connect it, see [MCP](rules/mcp.md). Without it, read `https://sulaf-qzfg8h.cranl.net/md/<id>.md`, which has the same text.
3. **Look before you write.** If `components.json` has no `@sulaf` registry, [register it](rules/install.md) first. Run `npx shadcn-vue@latest search @sulaf -q "<need>"`, then `npx shadcn-vue@latest view @sulaf/<id>`. The id is `reka/<name>` for a component built on Reka UI, and `<name>` for the rest. Prefer an existing item over new code.
4. **Install with the CLI**, never by pasting files: `npx shadcn-vue@latest add @sulaf/<id>`.
5. **Use the project's primitives.** Sulaf items build on shadcn-vue components such as `button` and `popover`. Do not write them again.
6. **Do not edit installed primitives** to change a Sulaf item. Wrap the item instead.
7. After installing, run the project's typecheck.

Read [install](rules/install.md), [MCP](rules/mcp.md), [icons](rules/icons.md) and [theming and RTL](rules/theming.md) when they apply. The item list is in [items.md](items.md).
