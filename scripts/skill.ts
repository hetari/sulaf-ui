/** Copy the built item list into the skill, or with `--check` compare it. Run `pnpm build` first. */
import { copyFile, readFile } from "node:fs/promises";

import { resolve } from "pathe";

const root = resolve(import.meta.dirname, "..");
const from = resolve(root, "packages/registry/dist/skill/items.md");
const to = resolve(root, "skills/sulaf/items.md");

if (process.argv.includes("--check")) {
  const [built, committed] = await Promise.all([
    readFile(from, "utf8"),
    readFile(to, "utf8").catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return null;
      throw error;
    }),
  ]);
  // `skills/` is not committed yet, so a fresh clone has no copy to compare.
  if (committed !== null && built !== committed) {
    console.error("skills/sulaf/items.md is stale; run pnpm build && pnpm skill:sync");
    process.exit(1);
  }
  process.stdout.write(committed === null ? "no local skill, skipped\n" : "skill references OK\n");
} else {
  await copyFile(from, to);
  process.stdout.write("synced skills/sulaf/items.md\n");
}
