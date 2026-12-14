/** Write the rule files of other agents from AGENTS.md, or with `--check` compare them. */
import { mkdir, readFile, writeFile } from "node:fs/promises";

import { dirname, resolve } from "pathe";

import { H2_RE, HARD_RULES_HEADING_RE } from "./regexp/agents";

const root = resolve(import.meta.dirname, "..");
const agents = await readFile(resolve(root, "AGENTS.md"), "utf8");
const heading = HARD_RULES_HEADING_RE.exec(agents);
const rules =
  heading &&
  agents
    .slice(heading.index + heading[0].length)
    .split(H2_RE)[0]
    ?.trim();
if (!rules) throw new Error('AGENTS.md has no "## Hard rules" section');

const outputs = {
  "skills/rules/00-project.mdc": `---
description: Sulaf hard rules (generated from AGENTS.md; do not edit)
alwaysApply: true
---

${rules}
`,
  ".github/copilot-instructions.md": `<!-- generated from AGENTS.md; do not edit -->

# Sulaf hard rules

${rules}

See AGENTS.md for commands and layout.
`,
};

const check = process.argv.includes("--check");
const results = await Promise.all(
  Object.entries(outputs).map(async ([file, content]) => {
    const path = resolve(root, file);
    if (!check) {
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, content);
      process.stdout.write(`wrote ${file}\n`);
      return true;
    }
    const current = await readFile(path, "utf8").catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return null;
      throw error;
    });
    // `skills/` is not committed yet, so a fresh clone has no copy to compare.
    if (current === content || (current === null && file.startsWith("skills/"))) return true;
    console.error(`${file} is out of date; run pnpm agents:sync`);
    return false;
  }),
);
if (results.includes(false)) process.exit(1);
if (check) process.stdout.write("agent files OK\n");
