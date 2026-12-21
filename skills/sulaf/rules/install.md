# Install

- Register the namespace in `components.json`: `"@sulaf": "https://sulaf-qzfg8h.cranl.net/r/{name}.json"`.
- Install by id: `npx shadcn-vue@latest add @sulaf/<id>`. The id is in [items.md](../items.md): `reka/<name>` for components built on Reka UI, `<name>` for composables.
- Or add by URL, with no setup: `npx shadcn-vue@latest add https://sulaf-qzfg8h.cranl.net/r/<id>.json`.
- `--overwrite` replaces the user's copy of a file. Ask before you use it.
