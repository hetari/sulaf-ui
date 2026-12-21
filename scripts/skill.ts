/**
 * Copy the built item list and the design into the skills, or with `--check` compare them.
 * Run `pnpm build` first.
 */
import { copyFile, readFile, writeFile } from "node:fs/promises";

import { resolve } from "pathe";

const root = resolve(import.meta.dirname, "..");
const itemsFrom = resolve(root, "packages/registry/dist/skill/items.md");
const itemsTo = resolve(root, "skills/sulaf/items.md");
const designFrom = resolve(root, "design/DESIGN.md");
const designTo = resolve(root, "skills/3-ui/references/design.md");

/** The skill copy of DESIGN.md: the same text, with links that work from `skills/3-ui/references`. */
const toSkillDesign = (text: string) =>
  text
    .replace(
      "Sulaf UI blueprint.\n",
      "Sulaf UI blueprint. The main copy is [design/DESIGN.md](../../../design/DESIGN.md).\n",
    )
    .replace("(../skills/3-ui/references/ui-blueprint.md)", "(ui-blueprint.md)")
    .replace(
      "(../skills/4-animation/references/motion-craft.md",
      "(../../4-animation/references/motion-craft.md",
    );

const readIfThere = (path: string) =>
  readFile(path, "utf8").catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return null;
    throw error;
  });

if (process.argv.includes("--check")) {
  const [builtItems, items, design, committedDesign] = await Promise.all([
    readFile(itemsFrom, "utf8"),
    readIfThere(itemsTo),
    readFile(designFrom, "utf8"),
    readIfThere(designTo),
  ]);
  // `skills/` is not committed yet, so a fresh clone has no copy to compare.
  if (items !== null && builtItems !== items) {
    console.error("skills/sulaf/items.md is stale; run pnpm build && pnpm skill:sync");
    process.exit(1);
  }
  if (committedDesign !== null && toSkillDesign(design) !== committedDesign) {
    console.error("skills/3-ui/references/design.md is stale; run pnpm skill:sync");
    process.exit(1);
  }
  process.stdout.write(items === null ? "no local skill, skipped\n" : "skill references OK\n");
} else {
  await copyFile(itemsFrom, itemsTo);
  await writeFile(designTo, toSkillDesign(await readFile(designFrom, "utf8")));
  process.stdout.write("synced skills/sulaf/items.md and skills/3-ui/references/design.md\n");
}
