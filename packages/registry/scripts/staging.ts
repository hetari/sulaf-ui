import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

import { rewriteImports } from "@sulaf/transforms";
import { dirname, resolve } from "pathe";

import { findItemFileProblems, formatItemFileProblems } from "./check-items";
import { type RegistryCss, mergeRegistryCssFromFiles } from "./css-to-registry";

export type RegistryFile = { path: string; type: string; target?: string };

export type RegistryItem = {
  name: string;
  files: RegistryFile[];
  css?: RegistryCss;
  cssVars?: Record<string, Record<string, string>>;
};

export type Manifest = { items: RegistryItem[] } & Record<string, unknown>;

export type StageOptions = {
  /** Package root: holds `registry.manual.json` and the source files it lists. */
  root: string;
  /** Runs the final registry build inside the staged tree (the `shadcn-vue build` adapter). */
  build: (stageDir: string) => Promise<void>;
  /** Progress lines, e.g. `console.log`. */
  log?: (line: string) => void;
};

export type StageResult = {
  /** The manifest as written to `<root>/dist/.stage/registry.json`. */
  manifest: Manifest;
  stageDir: string;
};

/**
 * Stage the registry: validate the manifest against disk, fold CSS files into
 * `item.css`, rewrite imports into `<root>/dist/.stage`, then hand over to `build`.
 */
export async function stageRegistry({
  root,
  build,
  log = () => {},
}: StageOptions): Promise<StageResult> {
  const stageDir = resolve(root, "dist/.stage");
  const manifest = JSON.parse(
    await readFile(resolve(root, "registry.manual.json"), "utf8"),
  ) as Manifest;

  const sources = new Map<string, string>();
  await Promise.all(
    manifest.items.flatMap((item) =>
      item.files.map(async (file) => {
        try {
          sources.set(file.path, await readFile(resolve(root, file.path), "utf8"));
        } catch {
          // reported as "unresolved" by the check below
        }
      }),
    ),
  );

  const problems = findItemFileProblems(manifest.items, (path) => sources.get(path));
  if (problems.length > 0) {
    throw new Error(
      `Registry items import files they do not ship:\n${formatItemFileProblems(problems)}`,
    );
  }

  for (const item of manifest.items) {
    const cssFiles = item.files.filter((file) => file.path.endsWith(".css"));
    if (cssFiles.length === 0) continue;
    item.css = mergeRegistryCssFromFiles(
      item.css,
      cssFiles.map((file) => sources.get(file.path)!),
    );
    item.files = item.files.filter((file) => !file.path.endsWith(".css"));
    for (const file of cssFiles) log(`${item.name}: ${file.path} → registry item.css`);
  }

  await rm(resolve(root, "dist"), { recursive: true, force: true });
  await mkdir(stageDir, { recursive: true });

  const writes: Promise<void>[] = [];
  for (const item of manifest.items) {
    for (const file of item.files) {
      const { code, primitives } = rewriteImports(sources.get(file.path)!, { file: file.path });
      log(
        `${item.name}: ${file.path}${primitives.length ? `  (primitives: ${primitives.join(", ")})` : ""}`,
      );
      const dest = resolve(stageDir, file.path);
      writes.push(mkdir(dirname(dest), { recursive: true }).then(() => writeFile(dest, code)));
    }
  }
  await Promise.all(writes);

  await writeFile(resolve(stageDir, "registry.json"), JSON.stringify(manifest, null, 2));
  await build(stageDir);
  return { manifest, stageDir };
}
