/**
 * Docs sections and their categories. They are set in one place,
 * `packages/registry/scripts/categories.ts`, which the registry rules also read.
 *
 * Layout under `content/docs/<section>/`:
 * - `index.md`: the section page.
 * - `<category>/index.md`: the category page; coming soon until the category has items.
 * - `<category>/<item>.md`: one page per item, in the folder of its `categories` entry.
 * - `<category>/<family>/index.md` and two or more `<item>.md`: a family, shown as one
 *   sidebar entry with a count, such as several kinds of button.
 */
export {
  CATEGORIES,
  PAGE_TYPES,
  SECTIONS,
  SECTION_LIST,
  sectionOf,
} from "../../../packages/registry/scripts/categories";
export type { Section, SectionConfig } from "../../../packages/registry/scripts/categories";
