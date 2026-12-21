import { readFileSync, readdirSync } from "node:fs";

import { resolve } from "pathe";
import { parse } from "vue/compiler-sfc";

import type { Example, ItemApi } from "./agent-schema";
import { type LoadedItem, root } from "./load";
import { TAG, WORD } from "./regexp/icons";

/** Where the CLI puts each kind, with the default aliases of `components.json`. */
const INSTALLED: Partial<Record<LoadedItem["kind"], string>> = {
  ui: "@/components/ui",
  blocks: "@/components",
  components: "@/components",
  hooks: "@/composables",
  lib: "@/lib",
};

/** The path users import an item from, such as `@/components/rating`. */
export const importPath = ({ kind, item }: LoadedItem) =>
  INSTALLED[kind] && `${INSTALLED[kind]}/${item.name}`;

/**
 * The demos of every item, as a user would write them. The docs app registers each component, so a
 * demo does not import them. A user's project does not, so this adds the missing imports.
 */
export function createExampleReader(
  items: LoadedItem[],
  apis: Map<string, ItemApi>,
  primitives: Map<string, string>,
) {
  /** Component name -> import path. */
  const components = new Map<string, string>(
    [...primitives].map(([name, folder]) => [name, `@/components/ui/${folder}`]),
  );
  // Longest first, so `data-grid-sort-menu` is not read as `data-grid`.
  const paths: [source: string, installed: string][] = [];
  for (const loaded of items) {
    const path = importPath(loaded);
    if (!path) continue;
    paths.push([`@sulaf/registry/${loaded.base}/${loaded.kind}/${loaded.item.name}`, path]);
    for (const name of apis.get(loaded.id)?.exports.values ?? []) components.set(name, path);
  }
  paths.sort(([a], [b]) => b.length - a.length);

  const convert = (source: string): string => {
    const { descriptor } = parse(source, { sourceMap: false });
    const script = descriptor.scriptSetup;
    const known = new Set((script?.content ?? "").match(WORD));
    const missing = new Map<string, string[]>();
    for (const tag of new Set(descriptor.template?.content.match(TAG))) {
      const name = tag.startsWith("</") ? tag.slice(2) : tag.slice(1);
      const path = components.get(name);
      if (!path || known.has(name)) continue;
      known.add(name);
      missing.set(path, [...(missing.get(path) ?? []), name]);
    }
    const imports = [...missing]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([path, names]) => `import { ${names.sort().join(", ")} } from "${path}";`)
      .join("\n");

    let code = source;
    if (imports && script) {
      const start = script.loc.start.offset;
      code = `${source.slice(0, start)}\n${imports}${source.slice(start)}`;
    } else if (imports) {
      code = `<script setup lang="ts">\n${imports}\n</script>\n\n${source}`;
    }
    for (const [from, to] of paths) {
      code = code.replaceAll(`"${from}"`, `"${to}"`).replaceAll(`"${from}/`, `"${to}/`);
    }
    return code.replaceAll('"@sulaf/ui/', '"@/').trim();
  };

  return ({ dir }: LoadedItem): Example[] => {
    const folder = resolve(root, dir, "examples");
    const files = readdirSync(folder, { withFileTypes: true }).filter(
      (file) => file.isFile() && file.name.endsWith(".vue"),
    );
    return files
      .map(({ name }) => ({
        name: name.slice(0, -".vue".length),
        code: convert(readFileSync(resolve(folder, name), "utf8")),
      }))
      .sort(
        (a, b) =>
          Number(b.name === "basic") - Number(a.name === "basic") || a.name.localeCompare(b.name),
      );
  };
}
