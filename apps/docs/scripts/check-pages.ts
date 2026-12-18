/**
 * Docs layout rules, so the sidebar stays in order at hundreds of items:
 * - every component, block, hook, lib and style item has exactly one page;
 * - a page sits in the section of its item type (`shared/taxonomy.ts`);
 * - section and category folders are exactly those of `packages/registry/scripts/categories.ts`,
 *   unprefixed, and an item's page sits in the folder of its category;
 * - a category with no items has a `soon: true` page (`pnpm docs:sync` adds it);
 * - a family folder sits in a category, has an `index.md` overview and two or more item pages;
 * - every `/docs/...` link in a page goes to a page that exists;
 * - prop tables match the source of the item, and every part and Sulaf prop is named on the page;
 * - every item stylesheet is imported by the docs stylesheet, so its demos render.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { ItemApi } from "../../../packages/registry/scripts/agent-schema";
import { fromRoot } from "../shared/from-root";
import {
  DOCS_LINK_RE,
  FRONTMATTER_ITEM_RE,
  INSTALL_TABS_RE,
  REFERENCE_RE,
  SOON_RE,
} from "../shared/regexp/surface";
import { REGISTRY_DIST, REGISTRY_SRC } from "../shared/repo-paths";
import { CATEGORIES, PAGE_TYPES, SECTIONS, sectionOf } from "../shared/taxonomy";
import { listPages, pagePath, stripOrder } from "../shared/utils/content-pages";
import { referenceProblems } from "../shared/utils/item-reference";

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

type IndexEntry = { id: string; type: string; categories?: string[] };
const index = JSON.parse(
  readFileSync(fromRoot(`${REGISTRY_DIST}/r/index.json`), "utf8"),
) as IndexEntry[];
const apis = JSON.parse(
  readFileSync(fromRoot(`${REGISTRY_DIST}/docs/item-api.json`), "utf8"),
) as Record<string, ItemApi>;
const byId = new Map(index.map((entry) => [entry.id, entry]));

// Pages name items by id: `reka/<name>`, or `<name>` for a shared item.
const need = new Set(index.filter((entry) => PAGE_TYPES.has(entry.type)).map((entry) => entry.id));

const content = path("../content/docs");
const files = listPages(content);
const paths = new Set(files.map(pagePath));
const pages = new Map<string, string>();
const errors: string[] = [];

// Section and category folders match `packages/registry/scripts/categories.ts`, which sets their
// order and titles. Missing ones are added by `pnpm docs:sync`.
const sync = "run pnpm docs:sync";
const folders = readdirSync(content, { withFileTypes: true }).filter((entry) =>
  entry.isDirectory(),
);
for (const [slug, config] of Object.entries(SECTIONS)) {
  const section = folders.find((entry) => stripOrder(entry.name) === slug)?.name;
  if (!section) {
    errors.push(`content/docs/${slug}: the section has no folder (${sync})`);
    continue;
  }
  if (section !== slug) errors.push(`${section}: name it ${slug}; the config sets the order`);
  if (!existsSync(`${content}/${section}/index.md`)) {
    errors.push(`${section}: the section needs an index.md (${sync})`);
  }
  const categories: Record<string, string> = "categories" in config ? config.categories : {};

  for (const folder of readdirSync(`${content}/${section}`, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue;
    const where = `${section}/${folder.name}`;
    const name = stripOrder(folder.name);
    if (!(name in categories)) {
      const home = CATEGORIES[name]?.section;
      errors.push(
        home
          ? `${where}: "${name}" is a ${home} category; move the folder to ${home}/${name}`
          : `${where}: "${name}" is not a ${slug} category; add it to packages/registry/scripts/categories.ts or move its pages`,
      );
      continue;
    }
    if (folder.name !== name) errors.push(`${where}: name it ${name}; the config sets the order`);
    if (existsSync(`${content}/${where}/.navigation.yml`)) {
      errors.push(`${where}/.navigation.yml: delete it; the title comes from the config`);
    }
  }

  for (const [name, title] of Object.entries(categories)) {
    const where = `${section}/${name}`;
    // An empty category says so: its `index.md` has `soon: true`, until its first item lands.
    const items = files.filter(
      (file) =>
        file.startsWith(`${where}/`) &&
        FRONTMATTER_ITEM_RE.test(readFileSync(`${content}/${file}`, "utf8")),
    ).length;
    const overview = `${where}/index.md`;
    const soon = existsSync(`${content}/${overview}`)
      ? SOON_RE.test(readFileSync(`${content}/${overview}`, "utf8"))
      : false;
    if (items === 0 && !soon) {
      errors.push(
        `${where}: ${title} has no items yet, so it needs an index.md with "soon: true" (${sync})`,
      );
    }
    if (items > 0 && soon) errors.push(`${overview}: the category has items; remove "soon: true"`);
  }
}

// Family folders: an overview and two or more item pages.
const families = new Map<string, { overview: boolean; items: number }>();

for (const file of files) {
  const source = readFileSync(`${content}/${file}`, "utf8");
  const items = new Set<string>(Array.from(source.matchAll(INSTALL_TABS_RE), (match) => match[2]!));
  const main = FRONTMATTER_ITEM_RE.exec(source)?.[1];
  if (main) items.add(main);

  for (const item of items) {
    if (!need.has(item)) errors.push(`${file}: item "${item}" does not exist in the registry`);
    if (pages.has(item)) errors.push(`${file}: item "${item}" already has a page`);
    pages.set(item, file);
  }

  for (const problem of referenceProblems(source, [...items], apis)) {
    errors.push(`${file}: ${problem}`);
  }
  for (const match of source.matchAll(REFERENCE_RE)) {
    if (!byId.has(match[2]!)) errors.push(`${file}: ::${match[1]} of "${match[2]}", not an item`);
  }

  for (const match of source.matchAll(DOCS_LINK_RE)) {
    const link = match[1]!;
    const target = link.length > "/docs".length && link.endsWith("/") ? link.slice(0, -1) : link;
    if (!paths.has(target)) errors.push(`${file}: link to "${target}", which is not a page`);
  }

  const [section = "", ...rest] = file.split("/");
  const config: { types: readonly string[] } | undefined =
    SECTIONS[stripOrder(section) as keyof typeof SECTIONS];
  if (!config) continue;
  const name = rest.pop()!;
  const [category, family, ...deeper] = rest;

  if (deeper.length) errors.push(`${file}: too deep; use <section>/<category>/<family>/<page>.md`);
  if (family) {
    const key = `${section}/${category}/${family}`;
    const counts = families.get(key) ?? { overview: false, items: 0 };
    if (name === "index.md") counts.overview = true;
    if (main) counts.items += 1;
    families.set(key, counts);
    if (name === "index.md" && main) errors.push(`${file}: a family overview documents no item`);
  }

  if (!main) {
    // `index.md` is the overview of a category or a family.
    if (category && name !== "index.md")
      errors.push(`${file}: a page in a category documents one item (set item:)`);
    continue;
  }
  const entry = byId.get(main);
  if (!entry) continue;

  // The item's category decides its section; an item with none goes in its type's flat section.
  const declared = entry.categories?.[0];
  const home = sectionOf(entry.type, declared);
  const want = home && (declared ? `${home}/${declared}` : home);
  const have = [stripOrder(section), category && stripOrder(category)].filter(Boolean).join("/");
  if (!want) errors.push(`${file}: no section holds ${entry.type} items without a category`);
  else if (!config.types.includes(entry.type) || have !== want) {
    errors.push(`${file}: item "${main}" belongs in ${want}/ (category "${declared ?? "none"}")`);
  }
}

for (const [folder, { overview, items }] of families) {
  if (!overview) errors.push(`${folder}: a family needs an index.md overview`);
  if (items < 2) errors.push(`${folder}: a family needs two or more item pages (has ${items})`);
}

for (const name of need) if (!pages.has(name)) errors.push(`item "${name}" has no docs page`);

// Item stylesheets must reach the docs, or their demos render unstyled.
const mainCss = readFileSync(path("../app/assets/css/main.css"), "utf8");
for (const file of readdirSync(fromRoot(REGISTRY_SRC), { recursive: true, encoding: "utf8" })) {
  if (file.endsWith(".css") && !file.includes("/examples/") && !mainCss.includes(file)) {
    errors.push(`app/assets/css/main.css: @import the item stylesheet ${REGISTRY_SRC}/${file}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
process.stdout.write(`docs pages OK (${pages.size} items)\n`);
