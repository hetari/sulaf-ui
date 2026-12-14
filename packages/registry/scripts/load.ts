import { pathToFileURL } from "node:url";

import { SHARED_BASE } from "@sulaf/transforms";
import { dirname, relative, resolve } from "pathe";
import { glob } from "tinyglobby";

import { type Item, KIND_TYPE, type Kind } from "./define";
import { KEBAB_NAME } from "./regexp/items";

export const root = resolve(import.meta.dirname, "..");

export { SHARED_BASE };

/**
 * Where an item is published under `/r/`, without `.json`: `<base>/<name>`, or `<name>` for
 * the shared base. Unique across the registry; the name alone is unique only inside a base.
 */
export const itemId = (base: string, name: string) =>
  base === SHARED_BASE ? name : `${base}/${name}`;

/** `src/<base>/<kind>/...` -> `src/<kind>/...`: the path the CLI sees, the same for every base. */
export const publishedPath = (path: string) => {
  const [src, , ...rest] = path.split("/");
  return [src, ...rest].join("/");
};

export interface LoadedItem {
  item: Item;
  type: string;
  kind: Kind;
  /** The primitive library folder under `src/`, such as `reka`, or `shared`. */
  base: string;
  /** See {@link itemId}. */
  id: string;
  /** `src/reka/ui/foo`, relative to packages/registry. */
  dir: string;
  /** `path` is relative to packages/registry. */
  files: { path: string; type: string; target?: string }[];
}

export async function loadItems(): Promise<LoadedItem[]> {
  const itemFiles = (await glob("src/*/*/*/item.ts", { cwd: root, absolute: true })).sort();
  return Promise.all(itemFiles.map(loadItem));
}

async function loadItem(abs: string): Promise<LoadedItem> {
  const item = ((await import(pathToFileURL(abs).href)) as { default: Item }).default;
  const dir = relative(root, dirname(abs));
  const [, base = "", kind] = dir.split("/") as [string, string, Kind];
  if (!KEBAB_NAME.test(base)) throw new Error(`${dir}: base folder "${base}" must be kebab-case`);
  if (!(kind in KIND_TYPE)) throw new Error(`${dir}: unknown item kind "${kind}"`);
  const type = item.type ?? KIND_TYPE[kind];

  const declared =
    item.files ??
    (
      await glob("**/*.{vue,ts,css}", {
        cwd: dirname(abs),
        ignore: ["item.ts", "**/*.{spec,test}.ts", "**/__tests__/**", "examples/**"],
      })
    )
      .sort()
      .map((path) => ({ path, type: undefined, target: undefined }));

  const files = declared.map((file) => ({
    path: `${dir}/${file.path}`,
    type: file.type ?? type,
    ...(file.target ? { target: file.target } : {}),
  }));

  return { item, type, kind, base, id: itemId(base, item.name), dir, files };
}
