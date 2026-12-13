/** Guard: anything catalogued says `catalog:`, and anything used twice is catalogued. */
import { readFile } from "node:fs/promises";

import { glob } from "tinyglobby";
import { parse } from "yaml";

const workspace = parse(await readFile("pnpm-workspace.yaml", "utf8")) as {
  catalog?: Record<string, string>;
};
const catalogued = new Set(Object.keys(workspace.catalog ?? {}));
const usage = new Map<string, Set<string>>();
const errors: string[] = [];
const FIELDS = ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"];

// Sequential, so problems are listed in a stable order.
// oxlint-disable no-await-in-loop
for (const file of (await glob(["package.json", "{apps,packages}/*/package.json"])).sort()) {
  const pkg = JSON.parse(await readFile(file, "utf8")) as Record<string, Record<string, string>>;
  for (const field of FIELDS) {
    for (const [name, range] of Object.entries(pkg[field] ?? {})) {
      if (range.startsWith("workspace:")) continue;
      if (catalogued.has(name) && !range.startsWith("catalog:")) {
        errors.push(`${file}: ${name}@${range} must be "catalog:"`);
      }
      usage.set(name, (usage.get(name) ?? new Set()).add(file));
    }
  }
}
for (const [name, files] of usage) {
  if (files.size > 1 && !catalogued.has(name)) {
    errors.push(`${name} is used in ${[...files].join(", ")} but is not in the catalog`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
process.stdout.write("catalog check OK\n");
