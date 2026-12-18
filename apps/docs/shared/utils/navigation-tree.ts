import type { ContentNavigationItem } from "@nuxt/content";

import type { NavigationItem } from "~/lib/navigation";

import { SECTION_LIST } from "../taxonomy";

/** Pages anywhere under a section folder (categories and families included) take its type. */
const SECTION_TYPES = SECTION_LIST.flatMap(([slug, section]): [string, "component" | "block"][] =>
  section.types.includes("registry:ui") || section.types.includes("registry:component")
    ? [[`/docs/${slug}/`, "component"]]
    : section.types.includes("registry:block")
      ? [[`/docs/${slug}/`, "block"]]
      : [],
);

function navigationItemType(item: ContentNavigationItem): "component" | "block" | "group" | "page" {
  if (item.children && item.children.length > 0) {
    return "group";
  }
  return SECTION_TYPES.find(([prefix]) => item.path.startsWith(prefix))?.[1] ?? "page";
}

function mapWithType(item: ContentNavigationItem): NavigationItem {
  const isLeaf = !item.children || item.children.length === 0;
  const customTitle = (item.navigation as { title?: string } | undefined)?.title;
  return {
    ...item,
    title: isLeaf && customTitle ? customTitle : item.title,
    type: navigationItemType(item),
    children: item.children?.map(mapWithType),
  };
}

export function transformDocsNavigation(data: ContentNavigationItem[]): NavigationItem[] {
  const doc = data.find((i) => i.stem === "docs");
  if (!doc) {
    return [];
  }

  const allDocs = doc.children?.map(mapWithType) ?? [];

  return [
    {
      ...doc,
      children: allDocs,
    },
  ];
}
