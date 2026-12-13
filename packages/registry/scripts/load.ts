import { pathToFileURL } from "node:url";

import { dirname, relative, resolve } from "pathe";
import { glob } from "tinyglobby";

import { type Item, KIND_TYPE, type Kind } from "./define";

export const root = resolve(import.meta.dirname, "..");

export interface LoadedItem {
  item: Item;
  type: string;
  kind: Kind;
  /** `src/ui/foo`, relative to packages/registry. */
  dir: string;
  /** `path` is relative to packages/registry. */
  files: { path: string; type: string; target?: string }[];
}

export async function loadItems(): Promise<LoadedItem[]> {
  const itemFiles = (await glob("src/*/*/item.ts", { cwd: root, absolute: true })).sort();
  return Promise.all(itemFiles.map(loadItem));
}

async function loadItem(abs: string): Promise<LoadedItem> {
  const item = ((await import(pathToFileURL(abs).href)) as { default: Item }).default;
  const dir = relative(root, dirname(abs));
  const kind = dir.split("/")[1] as Kind;
  if (!(kind in KIND_TYPE)) throw new Error(`${dir}: unknown item kind "${kind}"`);
  const type = item.type ?? KIND_TYPE[kind];

  const declared =
    item.files ??
    (
      await glob("**/*.{vue,ts,css}", {
        cwd: dirname(abs),
        ignore: ["item.ts", "**/*.{spec,test}.ts", "**/__tests__/**"],
      })
    )
      .sort()
      .map((path) => ({ path, type: undefined, target: undefined }));

  const files = declared.map((file) => ({
    path: `${dir}/${file.path}`,
    type: file.type ?? type,
    ...(file.target ? { target: file.target } : {}),
  }));

  return { item, type, kind, dir, files };
}
