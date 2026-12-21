import { dirname, join } from "pathe";
import ts from "typescript";
import { parse as parseSFC } from "vue/compiler-sfc";

export type ManifestItem = {
  /** The item id (`reka/foo`, or `use-bar` for a shared item), unique across bases. */
  name: string;
  registryDependencies?: string[];
  files: { path: string }[];
};

export type ItemFileProblem = {
  item: string;
  file: string;
  specifier: string;
  /** Path the specifier resolves to, when it resolves at all. */
  resolved?: string;
  reason: "unlisted" | "other-item" | "unresolved";
};

const EXTENSIONS = ["", ".ts", ".vue", ".css", "/index.ts"];

/** Relative specifiers imported by a shipped file; `.vue` files are read through their script blocks. */
export function relativeImports(file: string, source: string): string[] {
  const code = file.endsWith(".vue")
    ? (() => {
        const { descriptor } = parseSFC(source);
        return [descriptor.script?.content, descriptor.scriptSetup?.content]
          .filter(Boolean)
          .join("\n");
      })()
    : source;
  return ts
    .preProcessFile(code, true, true)
    .importedFiles.map((entry) => entry.fileName)
    .filter((specifier) => specifier.startsWith("."));
}

/**
 * Checks that every relative import of every shipped file lands on a file the item lists,
 * or on a file of an item it names in `registryDependencies` (transitively).
 * `readSource` returns a file's text, or undefined when it is not on disk.
 */
export function findItemFileProblems(
  items: ManifestItem[],
  readSource: (path: string) => string | undefined,
): ItemFileProblem[] {
  const byName = new Map(items.map((item) => [item.name, item]));
  // Longest first, so `https://x/r/reka/foo.json` finds `reka/foo` before a shared `foo`.
  const ids = [...byName.keys()].sort((a, b) => b.length - a.length);
  /** A dependency is an id, `@sulaf/<id>`, or a published URL such as `https://sulaf-qzfg8h.cranl.net/r/<id>.json`. */
  const targetOf = (dep: string) => {
    const id = ids.find(
      (candidate) =>
        dep === candidate || dep === `@sulaf/${candidate}` || dep.endsWith(`/${candidate}.json`),
    );
    return id === undefined ? undefined : byName.get(id);
  };
  const problems: ItemFileProblem[] = [];

  const reachable = (item: ManifestItem, seen = new Set<string>()): Set<string> => {
    const paths = new Set<string>();
    if (seen.has(item.name)) return paths;
    seen.add(item.name);
    for (const file of item.files) paths.add(file.path);
    for (const dep of item.registryDependencies ?? []) {
      const target = targetOf(dep);
      if (target) for (const path of reachable(target, seen)) paths.add(path);
    }
    return paths;
  };

  for (const item of items) {
    const allowed = reachable(item);
    for (const file of item.files) {
      if (file.path.endsWith(".css")) continue;
      const source = readSource(file.path);
      if (source === undefined) {
        problems.push({ item: item.name, file: file.path, specifier: "", reason: "unresolved" });
        continue;
      }
      for (const specifier of relativeImports(file.path, source)) {
        const base = join(dirname(file.path), specifier);
        const candidates = EXTENSIONS.map((ext) => `${base}${ext}`);
        const listed = candidates.find((candidate) => allowed.has(candidate));
        if (listed) {
          continue;
        }
        const onDisk = candidates.find((candidate) => readSource(candidate) !== undefined);
        problems.push({
          item: item.name,
          file: file.path,
          specifier,
          resolved: onDisk,
          reason: onDisk
            ? items.some((other) => other.files.some((f) => f.path === onDisk))
              ? "other-item"
              : "unlisted"
            : "unresolved",
        });
      }
    }
  }
  return problems;
}

export function formatItemFileProblems(problems: ItemFileProblem[]): string {
  return problems
    .map(({ item, file, specifier, resolved, reason }) => {
      const hint =
        reason === "unlisted"
          ? `add "${resolved}" to the item's files`
          : reason === "other-item"
            ? `add the owning item to registryDependencies`
            : `no file found`;
      return `${item}: ${file} imports "${specifier}" -> ${hint}`;
    })
    .join("\n");
}
