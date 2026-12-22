type AgentPromptPage = {
  origin: string;
  path: string;
  title: string;
  /** Id of the registry item of the page. A guide has none. */
  item?: string;
};

/** What a reader gives an AI, so that it finds the same thing through the MCP server. */
export function buildAgentPrompt({ origin, path, title, item }: AgentPromptPage) {
  const connect = `Use the \`sulaf\` MCP server. If it is not connected, add it (Streamable HTTP, ${origin}/mcp), for example with \`claude mcp add --transport http sulaf ${origin}/mcp\`. Setup for other agents: ${origin}/docs/getting-started/ai-agents`;
  const fallback = `If you cannot use MCP, read ${origin}/raw${path}.md instead, and tell me that you did.`;

  if (!item) {
    return `Help me with "${title}" from the Sulaf docs: ${origin}${path}

1. ${connect}
2. Call get-docs-page with the path "${path}", and follow what it says.

${fallback}`;
  }

  return `I want to use "${title}" (\`${item}\`) from Sulaf in my project: ${origin}${path}

Use exactly this item. Do not write your own version or swap in a similar one.

1. ${connect}
2. Call get-item with the id "${item}". For the other demos of the page, call get-item-example.
3. Read components.json. If it is missing, stop and ask me to run \`npx shadcn-vue@latest init\`.
4. Install it with the command that get-item gives. Do not paste its source, and do not edit the files in components/ui.
5. Use only the props, events, slots and exports that get-item lists. Do not guess others.
6. Run the type check of my project and fix what it reports.

${fallback}
If I have not said where to use it, ask me.`;
}
