import { z } from "zod";

import { getAgentItem } from "#server/utils/agent-items";

export default defineMcpTool({
  name: "get-item-example",
  title: "Get an example of a Sulaf item",
  description:
    "Get the full code of one example of a Sulaf item, with imports that work after the install. get-item already has the basic one and lists the other names.",
  inputSchema: {
    id: z.string().describe('The item id, such as "reka/rating"'),
    example: z.string().describe('The example name, such as "form"'),
  },
  inputExamples: [{ id: "reka/rating", example: "form" }],
  annotations: { readOnlyHint: true, openWorldHint: false },
  async handler({ id, example }) {
    const item = await getAgentItem(id);
    const found = item.examples.find(({ name }) => name === example.trim().toLowerCase());
    if (!found) {
      const names = item.examples.map(({ name }) => name).join(", ");
      throw new Error(`${item.id} has no example "${example}". It has: ${names || "none"}.`);
    }
    return `\`\`\`vue\n${found.code}\n\`\`\``;
  },
});
