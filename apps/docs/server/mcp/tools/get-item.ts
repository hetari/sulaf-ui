import { z } from "zod";

import { getAgentItem } from "#server/utils/agent-items";

import {
  type AgentSections,
  SECTION_TITLES,
} from "../../../../../packages/registry/scripts/agent-schema";

const sections = Object.keys(SECTION_TITLES) as [keyof AgentSections, ...(keyof AgentSections)[]];

export default defineMcpTool({
  name: "get-item",
  title: "Get a Sulaf item",
  description:
    "Get the install command, API and an example of one Sulaf item. Props, events, slots, types and exports are read from the source, so use exactly these names and do not guess others. Call this before you write code with an item. To save tokens, ask only for the sections you need.",
  inputSchema: {
    id: z.string().describe('The id from search-items, such as "reka/rating"'),
    sections: z
      .array(z.enum(sections))
      .optional()
      .describe("Only these sections. Leave it out to get all"),
  },
  inputExamples: [{ id: "reka/rating" }, { id: "reka/data-grid", sections: ["api"] }],
  annotations: { readOnlyHint: true, openWorldHint: false },
  async handler({ id, sections: wanted }) {
    const item = await getAgentItem(id);
    const keys = wanted?.length ? sections.filter((key) => wanted.includes(key)) : sections;
    const parts = keys.flatMap((key) => {
      const text = item.sections[key];
      return text ? [`## ${SECTION_TITLES[key]}\n\n${text}`] : [];
    });
    if (!parts.length) {
      const has = sections.filter((key) => item.sections[key]);
      return `${item.id} has no such section. It has: ${has.join(", ")}.`;
    }
    return [`# ${item.title} (${item.id})`, ...parts].join("\n\n");
  },
});
