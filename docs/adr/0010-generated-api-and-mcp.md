# ADR-0010: API read from the source, and an MCP server

## Status

Accepted

## Date

2026-12-18

## Context

Agents that use Sulaf had `llms.txt` and the raw docs pages. A raw page names its demos but does not hold their code, and its tables are written by hand. The `/md/<id>.md` pages had no props at all. Agents guessed prop names.

## Decision

- **The source is the reference.** `packages/registry/scripts/api.ts` reads props, events, slots, types and exports with `vue-component-meta`, the extractor of the Vue language tools. It runs at the end of the registry build.
- **One output, many readers.** The build writes `dist/md`, `dist/docs/agent`, `item-reference.json` and `item-api.json`. The `/md` pages, the MCP server, the docs blocks and the page check all read them.
- **Pages keep their written tables.** They explain more than the comments do. `check-pages.ts` fails when one names a prop that does not exist, or misses a part or a Sulaf prop. A new page can use `::api-reference`. Import lists are always generated.
- **MCP in the docs app,** with `@nuxtjs/mcp-toolkit`, at `/mcp`. It is stateless and read only. It ships in the same build as `/r`, so its API cannot be from another release.
- **Few tools.** `search-items`, `get-item`, `get-item-example`, `search-docs` and `get-docs-page`. Each tool costs context in every session of the user.
- **`whenToUse` and `avoid`** in `meta.docs` tell agents how to choose between similar items.

## Alternatives

- **Only the shadcn-vue MCP server:** it can search and install from any registry, but it knows no props, and no advice on when to use an item. It still works next to ours.
- **A package that runs on the user's machine (stdio):** rejected. It needs its own releases, so it can be older than the registry.
- **Replace the written tables:** rejected. It loses text that the comments do not have.
- **Nuxt `experimental.webmcp`:** not used. It gives tools to an agent inside the browser, on an open page, not to a coding agent. It is experimental too ([ADR-0009](0009-dependency-updates.md)).

## Consequences

- The registry build takes about 15 seconds longer, because it loads the types of every item.
- The docs need a server, as before: the MCP endpoint does not work with `nuxt generate`.
- The docs app has zod 4, and the rest of the workspace zod 3. (The registry also moved to zod 4 later, see ADR-0009.)
