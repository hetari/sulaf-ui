import { queryCollectionNavigation } from "@nuxt/content/server";
import { defineEventHandler } from "nuxt/server";
import { transformDocsNavigation } from "~~/shared/utils/navigation-tree";

export default defineEventHandler(async (event) => {
  // Not in dev: the browser would keep the old menu for an hour after a page moves.
  if (!import.meta.dev) {
    event.res.headers.set("Cache-Control", "public, max-age=3600, s-maxage=3600");
  }

  const data = await queryCollectionNavigation(event as any, "content", [
    "navigation",
    "new",
    "soon",
    "hide",
    "beta",
  ]);

  return transformDocsNavigation(data);
});
