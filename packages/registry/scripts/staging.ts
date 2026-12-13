import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

import { rewriteImports } from "@sulaf/transforms";
import { dirname, resolve } from "pathe";

import { findItemFileProblems, formatItemFileProblems } from "./check-items";
import { type RegistryCss, mergeRegistryCssFromFiles } from "./css-to-registry";
import type { LoadedItem } from "./load";

export type ManifestItem = {
  name: string;
  type: string;
  dependencies: string[];
  registryDependencies: string[];
  files: { path: string; type: string; target?: string }[];
  css?: RegistryCss;
  [key: string]: unknown;
};

export type Manifest = { items: ManifestItem[] } & Record<string, unknown>;

export type StageOptions = {
  /** Package root, which the item paths are relative to. */
  root: string;
  items: LoadedItem[];
  /** Where the built JSON is served, such as `https://sulaf.dev/r`. */
  baseUrl: string;
  homepage: string;
  /** Runs the final registry build inside the staged tree (the `shadcn-vue build` adapter). */
  build: (stageDir: string) => Promise<void>;
};

/** The framework the user already has. The CLI must not install it. */
const FRAMEWORK_PACKAGES = new Set(["nuxt"]);

const unique = (values: string[]) => [...new Set(values)].sort();

/**
 * Stage the registry: derive the manifest from the items and their imports, fold CSS files into
 * `item.css`, rewrite imports into `<root>/dist/.stage`, then hand over to `build`.
 */
export async function stageRegistry({ root, items, baseUrl, homepage, build }: StageOptions) {
  const stageDir = resolve(root, "dist/.stage");
  const urlFor = (name: string) => `${baseUrl}/${name}.json`;
  const sources = new Map<string, string>();
  const staged = new Map<string, string>();

  const names = items.map(({ item }) => item.name);
  const duplicates = names.filter((name, i) => names.indexOf(name) !== i);
  if (duplicates.length) throw new Error(`Duplicate item names: ${duplicates.join(", ")}`);

  const manifestItems: ManifestItem[] = [];
  // One item at a time, so errors come out in a stable order.
  // oxlint-disable no-await-in-loop
  for (const { item, type, files } of items) {
    const primitives: string[] = [];
    const siblings: string[] = [];
    const packages: string[] = [];
    const cssSources: string[] = [];

    const read = await Promise.all(
      files.map(async (file) => ({
        file,
        source: await readFile(resolve(root, file.path), "utf8").catch(() => {
          throw new Error(`${item.name}: listed file is missing: ${file.path}`);
        }),
      })),
    );
    for (const { file, source } of read) {
      sources.set(file.path, source);
      if (file.path.endsWith(".css")) {
        cssSources.push(source);
        continue;
      }
      const result = rewriteImports(source, { file: file.path });
      primitives.push(...result.primitives);
      siblings.push(...result.siblings.map((sibling) => sibling.name));
      packages.push(...result.packages.filter((name) => !FRAMEWORK_PACKAGES.has(name)));
      staged.set(file.path, result.code);
    }

    manifestItems.push({
      name: item.name,
      type,
      title: item.title,
      description: item.description,
      author: item.author,
      extends: item.extends,
      dependencies: unique([...packages, ...item.dependencies]),
      devDependencies: item.devDependencies.length ? item.devDependencies : undefined,
      registryDependencies: unique([
        ...primitives,
        ...siblings.map(urlFor),
        ...item.registryDependencies.map((dep) =>
          dep.startsWith("@sulaf/") ? urlFor(dep.slice("@sulaf/".length)) : dep,
        ),
      ]),
      files: files.filter((file) => !file.path.endsWith(".css")),
      cssVars: item.cssVars,
      css: mergeRegistryCssFromFiles(item.css, cssSources),
      docs: item.docs,
      categories: item.categories,
      meta: item.meta,
    });
  }

  const problems = findItemFileProblems(
    items.map(({ files }, i) => ({ ...manifestItems[i]!, files })),
    (path) => sources.get(path),
  );
  if (problems.length > 0) {
    throw new Error(
      `Registry items import files they do not ship:\n${formatItemFileProblems(problems)}`,
    );
  }

  await rm(resolve(root, "dist"), { recursive: true, force: true });
  await mkdir(stageDir, { recursive: true });
  await Promise.all(
    [...staged].map(async ([path, code]) => {
      const dest = resolve(stageDir, path);
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, code);
    }),
  );

  const manifest: Manifest = {
    $schema: "https://shadcn-vue.com/schema/registry.json",
    name: "sulaf",
    homepage,
    items: manifestItems,
  };
  await writeFile(resolve(stageDir, "registry.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  await build(stageDir);
  return { manifest, stageDir };
}
