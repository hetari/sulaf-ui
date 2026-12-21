import { existsSync, readFileSync, readdirSync } from "node:fs";

import { rewriteImports } from "@sulaf/transforms";
import { basename, resolve } from "pathe";

import { CATEGORIES, CATEGORISED_TYPES, PAGE_TYPES, SECTIONS, isCategory } from "./categories";
import { type IconMap, iconProblems } from "./check-icons";
import { findItemFileProblems, formatItemFileProblems } from "./check-items";
import { docsSchema } from "./docs-schema";
import { type LoadedItem, itemId } from "./load";
import { HEADLESS_FILE, PHYSICAL_CLASS, RELATIVE_ITEM_IMPORT, STYLING } from "./regexp/items";

export type CheckOptions = {
  root: string;
  items: LoadedItem[];
  /** Every package in the registry's package.json. */
  packages: Set<string>;
  icons: IconMap;
};

const NEEDS_DEMO = new Set([
  "registry:ui",
  "registry:block",
  "registry:component",
  "registry:style",
]);
const FILELESS_KINDS = new Set(["themes", "styles"]);

/** Demos live inside their item: `src/<base>/<kind>/<name>/examples/`. */
const hasDemo = (folder: string) =>
  existsSync(folder) && readdirSync(folder).some((file) => file.endsWith(".vue"));

/** Everything that must hold before an item ships. Returns one line per problem. */
export function findProblems({ root, items, packages, icons }: CheckOptions): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  const sources = new Map<string, string>();
  // Items whose imports could not be read, so what they depend on is unknown.
  const unreadable = new Set<string>();
  const imports: { name: string; files: { path: string }[]; registryDependencies: string[] }[] = [];

  for (const { item, type, kind, base, id, dir, files } of items) {
    const err = (message: string) => errors.push(`${id}: ${message}`);

    if (item.name !== basename(dir)) err(`name must equal its folder name "${basename(dir)}"`);
    if (seen.has(id)) err("duplicate item name in its base");
    seen.add(id);

    // ADR-0003, S1: one folder, one type, at least two files, or the CLI puts files elsewhere.
    if (!FILELESS_KINDS.has(kind) && files.length < 2) {
      err("needs at least two files (for a hook or lib, add an index.ts)");
    }
    if (new Set(files.map((file) => file.type)).size > 1) {
      err("every file must have the same type");
    }
    if (NEEDS_DEMO.has(type) && !hasDemo(resolve(root, dir, "examples"))) {
      err(`missing demo in ${dir}/examples/`);
    }

    const examples = resolve(root, dir, "examples");
    if (existsSync(examples)) {
      for (const file of readdirSync(examples).filter((name) => name.endsWith(".vue"))) {
        const source = readFileSync(resolve(examples, file), "utf8");
        source.split("\n").forEach((line, i) => {
          if (RELATIVE_ITEM_IMPORT.test(line)) {
            err(
              `${dir}/examples/${file}:${i + 1} import the item from "@sulaf/registry/${base}/${kind}/${item.name}", not ".."`,
            );
          }
        });
      }
    }

    if (NEEDS_DEMO.has(type) && !PAGE_TYPES.has(type)) {
      err(`no docs section holds ${type} items; add one to scripts/categories.ts`);
    }
    const categories = item.categories ?? [];
    const valid = `one of: ${Object.keys(CATEGORIES).join(", ")}`;
    if (CATEGORISED_TYPES.has(type) && categories.length !== 1) {
      err(`set categories to exactly one category (${valid})`);
    } else if (categories.length > 1) {
      err("set at most one category");
    }
    for (const category of categories) {
      if (!isCategory(category)) {
        err(`unknown category "${category}" (${valid})`);
        continue;
      }
      const section = CATEGORIES[category]!.section;
      if (!(SECTIONS[section].types as readonly string[]).includes(type)) {
        err(`category "${category}" is in ${section}, which holds no ${type} items`);
      }
    }

    const length = item.description?.length ?? 0;
    if (length < 40 || length > 160) {
      err(`description must be 40 to 160 characters (is ${length})`);
    }

    const docs = docsSchema.optional().safeParse(item.meta?.docs);
    if (!docs.success) {
      const issues = docs.error.issues.map((i) => `${i.path.join(".")} ${i.message}`);
      err(`meta.docs is invalid: ${issues.join("; ")}`);
    }
    const interactive = kind === "ui" && files.some((file) => HEADLESS_FILE.test(file.path));
    if (interactive && !(docs.success && docs.data?.a11y?.keys.length)) {
      err("interactive item: add meta.docs.a11y.keys (keyboard table)");
    }

    const siblings: string[] = [];
    for (const { path } of files) {
      if (!existsSync(resolve(root, path))) {
        err(`listed file is missing: ${path}`);
        continue;
      }
      const source = readFileSync(resolve(root, path), "utf8");
      sources.set(path, source);
      if (path.endsWith(".css")) continue;

      if (HEADLESS_FILE.test(path) && STYLING.test(source)) {
        err(`${path} is headless but has a class or cn()/cva()`);
      }
      source.split("\n").forEach((line, i) => {
        if (PHYSICAL_CLASS.test(line) && !line.includes("rtl-ok")) {
          err(`${path}:${i + 1} physical direction class (use logical ones, or mark it rtl-ok)`);
        }
      });
      for (const problem of iconProblems(path, source, icons)) err(`${path}: ${problem}`);

      try {
        const result = rewriteImports(source, { file: path });
        siblings.push(...result.siblings.map((sibling) => itemId(sibling.base, sibling.name)));
        for (const name of result.packages) {
          if (!packages.has(name)) {
            err(`${path} imports "${name}": add it to the registry package.json with "catalog:"`);
          }
        }
      } catch (error) {
        err((error as Error).message);
        unreadable.add(id);
      }
    }
    imports.push({
      name: id,
      files: files.filter((file) => sources.has(file.path)),
      registryDependencies: [...siblings, ...item.registryDependencies],
    });
  }

  const unshipped = findItemFileProblems(imports, (path) => sources.get(path)).filter(
    (problem) => !unreadable.has(problem.item),
  );
  if (unshipped.length > 0) errors.push(formatItemFileProblems(unshipped));
  return errors;
}
