import { queryCollection } from "@nuxt/content/server";
import { z } from "zod";

/** Agents pass a path, a full URL, or the `/raw/...md` form of a page. */
function pagePath(input: string): string {
  const path = URL.canParse(input) ? new URL(input).pathname : input.split("#")[0]!;
  const plain = path.startsWith("/raw/") ? path.slice("/raw".length) : path;
  const bare = plain.endsWith(".md") ? plain.slice(0, -".md".length) : plain;
  const trimmed = bare.endsWith("/") ? bare.slice(0, -1) : bare;
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export default defineMcpTool({
  name: "get-docs-page",
  title: "Get a Sulaf docs page",
  description:
    "Get one Sulaf docs page as Markdown, such as the installation guide. For the API of a component, get-item is shorter and exact.",
  inputSchema: {
    path: z.string().describe('The path, such as "/docs/getting-started/installation"'),
  },
  inputExamples: [{ path: "/docs/getting-started/installation" }],
  annotations: { readOnlyHint: true, openWorldHint: false },
  async handler({ path }) {
    const page = await queryCollection(useEvent(), "content").path(pagePath(path)).first();
    if (!page?.rawbody) {
      throw new Error(`There is no docs page "${path}". Call search-docs to find its path.`);
    }
    // A demo block holds only a name, so say where its code is.
    return page.item
      ? `${page.rawbody}\n\nFor the code of a demo, call get-item-example with id "${page.item}".`
      : page.rawbody;
  },
});
