import { queryCollection } from "@nuxt/content/server";
import { z } from "zod";
import { queryWords, wordScore } from "~~/shared/utils/word-score";

export default defineMcpTool({
  name: "search-docs",
  title: "Search the Sulaf docs",
  description:
    "Search the Sulaf docs pages: setup, theming notes, accessibility and guides. To find a component, use search-items. Returns page paths for get-docs-page.",
  inputSchema: {
    query: z.string().min(2).describe("What to look for"),
  },
  inputExamples: [{ query: "install in Nuxt" }],
  annotations: { readOnlyHint: true, openWorldHint: false },
  async handler({ query }) {
    const words = queryWords(query);
    const pages = await queryCollection(useEvent(), "content")
      .select("title", "description", "path", "rawbody", "soon")
      .where("path", "LIKE", "/docs/%")
      .all();
    const found = pages
      .filter((page) => !page.soon)
      .map((page) => ({
        page,
        score: wordScore(
          [
            [`${page.title} ${page.path}`, 6],
            [page.description ?? "", 3],
            [page.rawbody ?? "", 1],
          ],
          words,
        ),
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
    if (!found.length) return `No page matches "${query}".`;
    return found.map(({ page: { title, description, path } }) => ({ title, description, path }));
  },
});
