import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";

import { rewriteImports } from "@sulaf/transforms";
import { dirname, resolve } from "pathe";

import { findItemFileProblems, formatItemFileProblems } from "./check-items";
import { type RegistryCss, mergeRegistryCssFromFiles } from "./css-to-registry";
import { type LoadedItem, SHARED_BASE, itemId, publishedPath } from "./load";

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

/** One `registry.json` per base, built into its own folder under `dist/r`. */
export type StagedRegistry = {
  base: string;
  /** `dist/.stage/<base>`: the rewritten files and `registry.json`. */
  stageDir: string;
  /** `dist/r` for the shared base, `dist/r/<base>` for the others. */
  outDir: string;
  manifest: Manifest;
  /** The source of each entry of `manifest.items`, in the same order. */
  loaded: LoadedItem[];
};

export type StageOptions = {
  /** Package root, which the item paths are relative to. */
  root: string;
  items: LoadedItem[];
  /** Where the built JSON is served, such as `https://sulaf-qzfg8h.cranl.net/r`. */
  baseUrl: string;
  homepage: string;
  /** Builds one staged base into `outDir` (the `shadcn-vue build` adapter). */
  build: (stageDir: string, outDir: string) => Promise<void>;
};

/** The framework the user already has. The CLI must not install it. */
const FRAMEWORK_PACKAGES = new Set(["nuxt"]);

const unique = (values: string[]) => [...new Set(values)].sort();

/**
 * Stage the registry: derive the manifest from the items and their imports, fold CSS files into
 * `item.css`, rewrite imports into `<root>/dist/.stage/<base>`, then hand each base to `build`.
 * Staged paths drop the base (`src/<kind>/<name>/...`), so the CLI installs every base the same way.
 */
export async function stageRegistry({ root, items, baseUrl, homepage, build }: StageOptions) {
  const urlFor = (id: string) => `${baseUrl}/${id}.json`;
  const sources = new Map<string, string>();
  /** Source path -> rewritten code. */
  const staged = new Map<string, string>();

  const ids = items.map(({ id }) => id);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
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
      siblings.push(...result.siblings.map((sibling) => itemId(sibling.base, sibling.name)));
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
      // A versioned extra, such as `zod@^4.6.5`, replaces the bare name read from the imports.
      dependencies: unique([
        ...packages.filter(
          (name) => !item.dependencies.some((extra) => extra.startsWith(`${name}@`)),
        ),
        ...item.dependencies,
      ]),
      devDependencies: item.devDependencies.length ? item.devDependencies : undefined,
      registryDependencies: unique([
        ...primitives,
        ...siblings.map(urlFor),
        ...item.registryDependencies.map((dep) =>
          dep.startsWith("@sulaf/") ? urlFor(dep.slice("@sulaf/".length)) : dep,
        ),
      ]),
      files: files
        .filter((file) => !file.path.endsWith(".css"))
        .map((file) => ({ ...file, path: publishedPath(file.path) })),
      cssVars: item.cssVars,
      css: mergeRegistryCssFromFiles(item.css, cssSources),
      docs: item.docs,
      categories: item.categories,
      meta: item.meta,
    });
  }

  const problems = findItemFileProblems(
    items.map(({ id, files }, i) => ({ ...manifestItems[i]!, name: id, files })),
    (path) => sources.get(path),
  );
  if (problems.length > 0) {
    throw new Error(
      `Registry items import files they do not ship:\n${formatItemFileProblems(problems)}`,
    );
  }

  // Keep `dist/docs`: the docs app imports it, and `emitAgentFiles` writes it again. Removing it
  // would make a running dev server fail to resolve it until the build ends.
  const built = await readdir(resolve(root, "dist")).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  for (const entry of built) {
    if (entry !== "docs") await rm(resolve(root, "dist", entry), { recursive: true, force: true });
  }

  const bases = unique(items.map(({ base }) => base));
  const registries: StagedRegistry[] = [];
  for (const base of bases) {
    const stageDir = resolve(root, "dist/.stage", base);
    const outDir = resolve(root, "dist/r", base === SHARED_BASE ? "" : base);
    const inBase = items.flatMap((loaded, i) => (loaded.base === base ? [i] : []));

    await mkdir(stageDir, { recursive: true });
    await Promise.all(
      inBase
        .flatMap((i) => items[i]!.files)
        .filter((file) => staged.has(file.path))
        .map(async (file) => {
          const dest = resolve(stageDir, publishedPath(file.path));
          await mkdir(dirname(dest), { recursive: true });
          await writeFile(dest, staged.get(file.path)!);
        }),
    );

    const manifest: Manifest = {
      $schema: "https://shadcn-vue.com/schema/registry.json",
      name: "sulaf",
      homepage,
      items: inBase.map((i) => manifestItems[i]!),
    };
    await writeFile(resolve(stageDir, "registry.json"), `${JSON.stringify(manifest, null, 2)}\n`);
    registries.push({ base, stageDir, outDir, manifest, loaded: inBase.map((i) => items[i]!) });
  }

  // Shared first: it builds into `dist/r`, the parent of every other base's folder.
  for (const { stageDir, outDir } of [...registries].sort(
    (a, b) => Number(b.base === SHARED_BASE) - Number(a.base === SHARED_BASE),
  )) {
    await build(stageDir, outDir);
  }
  return { registries };
}
