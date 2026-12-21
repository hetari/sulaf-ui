import { SECTIONS, SECTION_LIST } from "../../shared/taxonomy";
import type { SectionConfig } from "../../shared/taxonomy";

export type NavigationItemType = "page" | "component" | "block" | "group";

/**
 * The one navigation item shape shared across the content tree, the
 * sidebar, the mobile nav, and the command palette. Previously split
 * between this file's `SidebarNavigationItem` and `useNavigation.ts`'s
 * `NavigationItem` — two names for the same near-identical structure.
 */
export type NavigationItem = {
  title: string;
  path: string;
  stem?: string;
  children?: NavigationItem[];
  page?: boolean;
  type?: NavigationItemType;
  new?: boolean;
  beta?: boolean;
  soon?: boolean;
  hide?: boolean;
  /** A file outside the docs pages. Menus load it in full instead of routing to it. */
  external?: boolean;
  navigation?: {
    title?: string;
    icon?: string;
  };
  [key: string]: unknown;
};

export type NavLink = {
  name: string;
  href: string;
};

/**
 * The one place to change navigation. The header, desktop sidebar, mobile menu,
 * search menu, home page, and section lists all read from here.
 *
 * Sections, their categories, titles, icons and order are not set here: they come from
 * `packages/registry/scripts/categories.ts`. Page titles and badges (`new`, `beta`, `soon`)
 * come from each page's front matter in `content/docs/`.
 */
export const NAVIGATION = {
  home: { name: "Home", href: "/" },
  /** Header links, in this order. */
  main: {
    docs: { name: "Docs", href: "/docs/getting-started/introduction" },
    ...sectionLinks(),
  },
  /**
   * The first sidebar group. A page listed here leaves its content folder group.
   * Pages show in content file order.
   */
  pinned: {
    label: "Sections",
    paths: [
      "/docs/getting-started/introduction",
      "/docs/getting-started/installation",
      "/docs/getting-started/ai-agents",
      "/docs/getting-started/registries",
      "/docs/getting-started/changelog",
      ...SECTION_LIST.map(([slug]) => `/docs/${slug}`),
    ],
    /** Files listed after the pages in the same group. */
    files: [
      { title: "llms.txt", path: "/llms.txt" },
      { title: "llms-full.txt", path: "/llms-full.txt" },
    ],
  },
  /** Page paths to leave out of every menu. Front matter `hide: true` does the same. */
  hiddenPages: [] as string[],
  /** Content folder titles to leave out of every menu. */
  hiddenGroups: [] as string[],
  /** Sections by folder name. Their order, titles, icons and categories win over the content. */
  sections: SECTIONS as Record<string, SectionConfig>,
};

function sectionLinks() {
  return Object.fromEntries(
    SECTION_LIST.map(([slug, section]) => [slug, { name: section.title, href: `/docs/${slug}` }]),
  ) as Record<keyof typeof SECTIONS, NavLink>;
}

/** A page, or a family: one entry for several variant pages, such as three kinds of button. */
export type NavEntry = NavigationItem & {
  /** The family's variant pages, without its overview page. */
  variants?: NavigationItem[];
};

/** A category inside a section, such as `components/inputs/`. */
export type NavCategory = {
  title: string;
  path: string;
  /** The category's own `index.md`, if it has one. */
  overview?: NavigationItem;
  /** The category has no entries yet. */
  soon?: boolean;
  entries: NavEntry[];
};

export type NavGroup = {
  title: string;
  icon?: string;
  soon?: boolean;
  /** Every visible page of the group, flat and in content order. Search and menus use this. */
  items: NavigationItem[];
  /** Pages and families that sit in no category. */
  entries: NavEntry[];
  categories: NavCategory[];
  /** Entries in the group, a family counted once. Not set on the pinned group. */
  count?: number;
};

const isFolder = (item: NavigationItem) => Boolean(item.children?.length);

/**
 * Turns the content tree into the groups that every menu renders.
 *
 * A section folder (`components/`) holds pages and category folders. A category folder holds
 * an optional `index.md` overview, pages and family folders. A family folder holds an `index.md`
 * overview and its variant pages.
 *
 * A section in `config.sections` takes its title, icon and order from there, and lists exactly
 * the categories set there, in that order. A category with no pages, or no folder yet, is coming
 * soon. A section set there but missing from the content still shows, as coming soon.
 */
export function buildNavGroups(
  root: NavigationItem | undefined,
  config: typeof NAVIGATION = NAVIGATION,
): NavGroup[] {
  const sections = root?.children ?? [];
  const isVisible = (page: NavigationItem) => !page.hide && !config.hiddenPages.includes(page.path);
  const isListed = (page: NavigationItem) =>
    isVisible(page) && !config.pinned.paths.includes(page.path);
  const hiddenGroups = config.hiddenGroups.map((title) => title.toLowerCase());
  const slugOf = (item: NavigationItem) => item.path.split("/").at(-1) ?? "";

  const family = (folder: NavigationItem): NavEntry | undefined => {
    const pages = (folder.children ?? []).filter(isListed);
    const overview = pages.find((page) => page.path === folder.path);
    const variants = pages.filter((page) => page !== overview);
    const first = overview ?? variants[0];
    if (!first) return undefined;
    return { ...first, title: overview?.title ?? folder.title, path: first.path, variants };
  };
  const entry = (item: NavigationItem): NavEntry | undefined =>
    isFolder(item) ? family(item) : isListed(item) ? item : undefined;
  const entriesOf = (items: NavigationItem[]) =>
    items.map(entry).filter((item): item is NavEntry => Boolean(item));
  const pagesOf = (entries: NavEntry[]) =>
    entries.flatMap((item) => [
      ...(item.variants && item.path !== item.variants[0]?.path ? [item] : []),
      ...(item.variants ?? [item]),
    ]);

  /** A category from its folder, or from its `index.md` alone, which may come back as a page. */
  const category = (node: NavigationItem, title = node.title): NavCategory => {
    const pages = isFolder(node) ? (node.children ?? []) : [node];
    const found = pages.find((page) => !isFolder(page) && page.path === node.path);
    const overview = found && isListed(found) ? found : undefined;
    const entries = entriesOf(pages.filter((page) => page !== found));
    return { title, path: node.path, overview, soon: entries.length === 0, entries };
  };

  const pinned: NavGroup = {
    title: config.pinned.label,
    items: [],
    entries: [],
    categories: [],
  };
  const groups: { order: number; group: NavGroup }[] = [];
  const sectionSlugs = Object.keys(config.sections);
  const seen = new Set<string>();

  const addGroup = (
    section: NavigationItem,
    entries: NavEntry[],
    categories: NavCategory[],
    configured?: SectionConfig,
  ) => {
    const count = entries.length + categories.reduce((sum, item) => sum + item.entries.length, 0);
    groups.push({
      order: configured ? sectionSlugs.indexOf(slugOf(section)) : -1,
      group: {
        title: configured?.title ?? section.title,
        icon: configured?.icon ?? section.navigation?.icon,
        soon: section.soon || (count === 0 && categories.length > 0),
        items: [
          ...pagesOf(entries),
          ...categories.flatMap((item) => [
            ...(item.overview ? [item.overview] : []),
            ...pagesOf(item.entries),
          ]),
        ],
        entries,
        categories,
        count,
      },
    });
  };

  for (const section of sections) {
    const children = section.children ?? [];
    // In content file order, not the order of `pinned.paths`.
    pinned.items.push(
      ...children.filter(
        (page) => !isFolder(page) && isVisible(page) && config.pinned.paths.includes(page.path),
      ),
    );
    const configured = config.sections[slugOf(section)];
    if (configured) seen.add(slugOf(section));
    if (hiddenGroups.includes((configured?.title ?? section.title).toLowerCase())) continue;

    const isCategory = (child: NavigationItem) =>
      child.path !== section.path &&
      (isFolder(child) ||
        Boolean(child.stem?.endsWith("/index")) ||
        Boolean(configured?.categories?.[slugOf(child)]));

    if (configured?.categories) {
      const nodes = new Map(children.filter(isCategory).map((child) => [slugOf(child), child]));
      const categories = Object.entries(configured.categories).map(([slug, title]) => {
        const node = nodes.get(slug);
        return node
          ? category(node, title)
          : { title, path: `${section.path}/${slug}`, soon: true, entries: [] };
      });
      addGroup(
        section,
        entriesOf(children.filter((child) => !isCategory(child))),
        categories,
        configured,
      );
      continue;
    }

    const categories = children
      .filter(isCategory)
      .map((node) => category(node))
      .filter((item) => item.entries.length > 0 || item.overview?.soon);
    addGroup(
      section,
      entriesOf(children.filter((child) => !isCategory(child))),
      categories,
      configured,
    );
  }

  // A section set in the config whose folder does not exist yet.
  for (const [slug, configured] of Object.entries(config.sections)) {
    if (seen.has(slug) || hiddenGroups.includes(configured.title.toLowerCase())) continue;
    const path = `${root?.path ?? "/docs"}/${slug}`;
    const categories = Object.entries(configured.categories ?? {}).map(([name, title]) => ({
      title,
      path: `${path}/${name}`,
      soon: true,
      entries: [],
    }));
    addGroup({ title: configured.title, path, soon: true }, [], categories, configured);
  }

  pinned.items.push(...config.pinned.files.map((file) => ({ ...file, external: true })));
  pinned.entries = pinned.items;

  // Sections not in the config keep content order, before those that are.
  const ordered = groups
    .map((item, index) => ({ ...item, index }))
    .sort((a, b) => a.order - b.order || a.index - b.index)
    .map((item) => item.group);

  return [pinned, ...ordered].filter((group) => group.items.length > 0 || group.soon);
}
