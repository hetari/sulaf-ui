# MCP

The server is `https://sulaf-qzfg8h.cranl.net/mcp` (Streamable HTTP, read only, no account). Ask the user before you change their MCP config.

- Claude Code: `claude mcp add --transport http sulaf https://sulaf-qzfg8h.cranl.net/mcp`
- Codex: `codex mcp add sulaf --url https://sulaf-qzfg8h.cranl.net/mcp`
- Cursor, in `.cursor/mcp.json`: `{ "mcpServers": { "sulaf": { "url": "https://sulaf-qzfg8h.cranl.net/mcp" } } }`
- VS Code, in `.vscode/mcp.json`: `{ "servers": { "sulaf": { "type": "http", "url": "https://sulaf-qzfg8h.cranl.net/mcp" } } }`

| Tool               | Use it to                                                                          |
| :----------------- | :--------------------------------------------------------------------------------- |
| `search-items`     | Find an item for a need. Read `whenToUse` and `avoid` first.                       |
| `get-item`         | Get the install command, API and basic example. Ask for `sections` to save tokens. |
| `get-item-example` | Get another example by name.                                                       |
| `search-docs`      | Find a guide, such as installation.                                                |
| `get-docs-page`    | Read a docs page.                                                                  |
