import { z } from "zod";
import { CATEGORIES } from "~~/shared/taxonomy";

import { listAgentItems, rankAgentItems } from "#server/utils/agent-items";

const categories = Object.keys(CATEGORIES) as [string, ...string[]];

export default defineMcpTool({
  name: "search-items",
  title: "Search Sulaf items",
  description:
    "Find Sulaf components, composables and Tailwind utilities for Vue and Nuxt. Call this before you write UI by hand. Give a need in plain words, or no query to list everything. Returns ids for get-item, with when to use each one and when not to.",
  inputSchema: {
    query: z.string().optional().describe('The need, such as "reorder a list" or "upload files"'),
    category: z.enum(categories).optional().describe("Only this category"),
    limit: z.number().int().min(1).max(100).optional().describe("Most results. Default 10"),
  },
  inputExamples: [{ query: "pick a time" }, { category: "inputs", limit: 50 }],
  annotations: { readOnlyHint: true, openWorldHint: false },
  async handler({ query, category, limit }) {
    const all = await listAgentItems();
    const pool = category ? all.filter((item) => item.category === category) : all;
    const found = rankAgentItems(pool, query);
    // With no query the caller wants the list, so do not cut it.
    const shown = found.slice(0, limit ?? (query ? 10 : found.length));
    if (!shown.length) {
      return `No item matches "${query}". Sulaf may not have it: check shadcn-vue next. Categories here: ${categories.join(", ")}.`;
    }
    return {
      total: found.length,
      items: shown.map(({ exports: _exports, whenToUse, avoid, ...item }) => ({
        ...item,
        ...(whenToUse.length ? { whenToUse } : {}),
        ...(avoid.length ? { avoid } : {}),
      })),
    };
  },
});
