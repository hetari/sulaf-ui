import { readFileSync } from "node:fs";

import { resolve } from "pathe";

import type { IconMap } from "./check-icons";
import { findProblems } from "./check-rules";
import { loadItems, root } from "./load";

const readJson = <T>(path: string) => JSON.parse(readFileSync(resolve(root, path), "utf8")) as T;

const pkg =
  readJson<Record<"dependencies" | "devDependencies", Record<string, string>>>("package.json");

const errors = findProblems({
  root,
  items: await loadItems(),
  packages: new Set(Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })),
  icons: readJson<IconMap>("scripts/icon-map.json"),
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
process.stdout.write("registry check OK\n");
