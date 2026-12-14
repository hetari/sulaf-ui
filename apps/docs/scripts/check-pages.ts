/** Every component, block and hook in the registry is documented on one page, by `item:` or `::install-tabs`. */
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { fromRoot } from "../shared/from-root";
import { FRONTMATTER_ITEM_RE, INSTALL_TABS_RE } from "../shared/regexp/surface";
import { REGISTRY_DIST } from "../shared/repo-paths";

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

const index = JSON.parse(readFileSync(fromRoot(`${REGISTRY_DIST}/r/index.json`), "utf8")) as {
  id: string;
  type: string;
}[];

const PAGE_TYPES = new Set([
  "registry:ui",
  "registry:block",
  "registry:component",
  "registry:hook",
]);
// Pages name items by id: `reka/<name>`, or `<name>` for a shared item.
const need = new Set(index.filter((i) => PAGE_TYPES.has(i.type)).map((i) => i.id));

const content = path("../content/docs");
const pages = new Map<string, string>();
const errors: string[] = [];

for (const file of readdirSync(content, { recursive: true, encoding: "utf8" })) {
  if (!file.endsWith(".md")) continue;
  const source = readFileSync(`${content}/${file}`, "utf8");
  const items = new Set<string>(Array.from(source.matchAll(INSTALL_TABS_RE), (match) => match[2]!));
  const main = FRONTMATTER_ITEM_RE.exec(source)?.[1];
  if (main) items.add(main);

  for (const item of items) {
    if (!need.has(item)) errors.push(`${file}: item "${item}" does not exist in the registry`);
    if (pages.has(item)) errors.push(`${file}: item "${item}" already has a page`);
    pages.set(item, file);
  }
}

for (const name of need) if (!pages.has(name)) errors.push(`item "${name}" has no docs page`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
process.stdout.write("docs pages OK\n");
