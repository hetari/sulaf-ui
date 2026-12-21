import { listAgentItems } from "#server/utils/agent-items";

export default defineMcpResource({
  name: "items",
  title: "All Sulaf items",
  description: "The id and description of every Sulaf item.",
  uri: "sulaf://items",
  metadata: { mimeType: "text/markdown" },
  async handler(uri: URL) {
    const items = await listAgentItems();
    const text = items.map(({ id, description }) => `- \`${id}\`: ${description}`).join("\n");
    return { contents: [{ uri: uri.toString(), mimeType: "text/markdown", text }] };
  },
});
