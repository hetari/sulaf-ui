/**
 * The one place that shapes the docs: its sections, their order, and the categories in each.
 *
 * - A key here is a docs section: a header link, a sidebar group and the folder
 *   `apps/docs/content/docs/<section>/`. Sections show in this order.
 * - `categories` maps a category slug to its title. Each one is a collapsible sidebar heading, in
 *   this order, and the folder `<section>/<category>/`. A category with no items shows as soon.
 * - An item names its category in `categories`, and that decides its section.
 *
 * Add a section or category together with its first item, not before. The first block, for
 * example, needs a section that holds `registry:block`:
 *
 *   blocks: { title: "Blocks", types: ["registry:block"], categories: { forms: "Forms" } },
 *
 * Then add the item's page and run `pnpm docs:sync`, which adds the section page.
 * Category slugs are unique across all sections.
 *
 * order them by name
 */
export const SECTIONS = {
  components: {
    title: "Components",
    types: ["registry:ui", "registry:component"],
    categories: {
      actions: "Actions",
      animation: "Animation",
      code: "Code",
      controls: "Controls",
      "data-display": "Data Display",
      "date-time": "Date & Time",
      feedback: "Feedback",
      "image-effects": "Image Effects",
      inputs: "Inputs",
      layout: "Layout",
      media: "Media",
      mockups: "Mockups",
      overlays: "Overlays",
      selection: "Selection",
    },
  },
  composables: {
    title: "Composables",
    types: ["registry:hook"],
  },
  utilities: {
    title: "Utilities",
    types: ["registry:lib", "registry:style"],
  },
} as const satisfies Record<string, SectionConfig>;

export type SectionConfig = {
  title: string;
  /** A `lucide:<name>` icon for the sidebar group. */
  icon?: string;
  /** Registry types whose pages may sit in this section. */
  types: readonly string[];
  /** Category slug to title. Without it, the section is a flat list of pages. */
  categories?: Readonly<Record<string, string>>;
};

export type Section = keyof typeof SECTIONS;

export const SECTION_LIST = Object.entries(SECTIONS) as [Section, SectionConfig][];

/** Every category slug, with its title and section, in sidebar order. */
export const CATEGORIES: Record<string, { title: string; section: Section }> = {};
for (const [section, config] of SECTION_LIST) {
  for (const [slug, title] of Object.entries(config.categories ?? {})) {
    if (slug in CATEGORIES) {
      throw new Error(`category "${slug}" is in both ${CATEGORIES[slug]!.section} and ${section}`);
    }
    CATEGORIES[slug] = { title, section };
  }
}

export const isCategory = (value: string) => value in CATEGORIES;

/** Registry types that need a docs page. */
export const PAGE_TYPES = new Set(SECTION_LIST.flatMap(([, config]) => config.types));

/**
 * Registry types that must name a category: those held only by sections with categories.
 * A hook needs none, since `composables` holds hooks and has no categories.
 */
export const CATEGORISED_TYPES = new Set(
  [...PAGE_TYPES].filter((type) =>
    SECTION_LIST.every(([, config]) => !config.types.includes(type) || config.categories),
  ),
);

/** The section an item's page goes in: its category's, or else the flat section of its type. */
export function sectionOf(type: string, category?: string): Section | undefined {
  if (category) return CATEGORIES[category]?.section;
  return SECTION_LIST.find(([, config]) => config.types.includes(type) && !config.categories)?.[0];
}
