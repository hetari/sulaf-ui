/** Guard: which workspace package may depend on which, and what source files may import. */
import { readFile } from "node:fs/promises";

import { glob } from "tinyglobby";

import { IMPORT_SPECIFIER } from "./regexp/imports";

const ALLOWED: Record<string, string[]> = {
  // Its sync scripts normalise imports with transforms. Its source may not (see RULES).
  "@sulaf/ui": ["@sulaf/transforms"],
  "@sulaf/transforms": [],
  "@sulaf/registry": ["@sulaf/ui", "@sulaf/transforms"],
  "@sulaf/docs": ["@sulaf/ui", "@sulaf/registry", "@sulaf/transforms"],
};

const RULES: { files: string; forbidden: (specifier: string) => boolean; why: string }[] = [
  {
    files: "packages/ui/src/**/*.{vue,ts}",
    forbidden: (s) => ["registry", "transforms", "docs"].some((n) => s.startsWith(`@sulaf/${n}`)),
    why: "the UI library must not import other workspace packages",
  },
  {
    files: "packages/registry/src/**/*.{vue,ts}",
    forbidden: (s) => s.startsWith("@sulaf/docs") || s.includes("apps/"),
    why: "the registry must not import from apps",
  },
  {
    files: "apps/docs/**/*.{vue,ts}",
    forbidden: (s) => {
      const folder = "@sulaf/ui/components/ui/";
      return s.startsWith(folder) && s.slice(folder.length).includes("/");
    },
    why: "docs must import primitive folders, not deep files",
  },
];
const IGNORE = ["**/node_modules/**", "**/.nuxt/**", "**/.output/**", "**/.data/**"];

const errors: string[] = [];

// Sequential, so problems are listed in a stable order.
// oxlint-disable no-await-in-loop
for (const file of await glob("{apps,packages}/*/package.json")) {
  const pkg = JSON.parse(await readFile(file, "utf8")) as {
    name: string;
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
    optionalDependencies?: Record<string, string>;
    peerDependencies?: Record<string, string>;
  };
  const allowed = ALLOWED[pkg.name];
  if (!allowed) {
    errors.push(`${file}: unknown workspace package "${pkg.name}" (add it to ALLOWED)`);
    continue;
  }
  const deps = {
    ...pkg.dependencies,
    ...pkg.devDependencies,
    ...pkg.optionalDependencies,
    ...pkg.peerDependencies,
  };
  for (const dep of Object.keys(deps)) {
    if (dep.startsWith("@sulaf/") && !allowed.includes(dep)) {
      errors.push(`${pkg.name} must not depend on ${dep}`);
    }
  }
}

for (const { files, forbidden, why } of RULES) {
  for (const file of await glob(files, { ignore: IGNORE })) {
    for (const match of (await readFile(file, "utf8")).matchAll(IMPORT_SPECIFIER)) {
      const specifier = match.groups.specifier!;
      if (forbidden(specifier)) errors.push(`${file}: imports "${specifier}": ${why}`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
process.stdout.write("boundaries OK\n");
