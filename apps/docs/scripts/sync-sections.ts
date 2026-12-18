/**
 * Adds the docs folders and pages that `packages/registry/scripts/categories.ts` asks for and
 * the content does not have yet:
 * - `content/docs/<section>/index.md`, the section page;
 * - `content/docs/<section>/<category>/index.md`, a coming-soon page for a category with no items.
 *
 * It only creates files. It never changes or deletes one, so a category you take out of the
 * config keeps its folder until you move or delete it (`pnpm check` names it).
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { SECTION_LIST } from "../shared/taxonomy";
import { stripOrder } from "../shared/utils/content-pages";

const content = fileURLToPath(new URL("../content/docs", import.meta.url));
const created: string[] = [];

const write = (relative: string, text: string) => {
  const file = `${content}/${relative}`;
  if (existsSync(file)) return;
  mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  writeFileSync(file, text);
  created.push(relative);
};

/** The folder of a section or category, with or without an order prefix. */
const folderOf = (parent: string, slug: string) =>
  (existsSync(`${content}/${parent}`) ? readdirSync(`${content}/${parent}`) : []).find(
    (name) => stripOrder(name) === slug,
  ) ?? slug;

for (const [slug, section] of SECTION_LIST) {
  const folder = folderOf("", slug);
  const kind = section.title.toLowerCase();
  write(
    `${folder}/index.md`,
    `---\ntitle: ${section.title}\ndescription: Browse Sulaf ${kind}, copied into your project as source you own.\n---\n\n::components-list{section="${section.title}"}\n`,
  );

  for (const [category, title] of Object.entries(section.categories ?? {})) {
    const dir = `${folder}/${folderOf(folder, category)}`;
    const hasPages =
      existsSync(`${content}/${dir}`) &&
      readdirSync(`${content}/${dir}`, { recursive: true, encoding: "utf8" }).some((file) =>
        file.endsWith(".md"),
      );
    if (hasPages) continue;
    write(
      `${dir}/index.md`,
      `---\ntitle: ${title}\ndescription: ${title} ${kind} for Sulaf. The first items are on the way.\nsoon: true\n---\n\nThere is nothing in ${title} yet. The first items are on the way.\n\nNew items are listed in the [changelog](/docs/getting-started/changelog) when they ship.\n`,
    );
  }
}

process.stdout.write(
  created.length
    ? `docs:sync created:\n${created.map((file) => `  content/docs/${file}`).join("\n")}\n`
    : "docs:sync: nothing to add\n",
);
