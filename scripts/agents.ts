/** Write the rule files of other agents from AGENTS.md, or with `--check` compare them. */
import { readFile, writeFile } from "node:fs/promises";

import { resolve } from "pathe";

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
let stale = 0;
for (const [file, content] of Object.entries(outputs)) {
  const path = resolve(root, file);
  if (!check) {
    await writeFile(path, content);
    process.stdout.write(`wrote ${file}\n`);
  } else if ((await readFile(path, "utf8").catch(() => "")) !== content) {
    console.error(`${file} is out of date; run pnpm agents:sync`);
    stale++;
  }
}
if (stale) process.exit(1);
if (check) process.stdout.write("agent files OK\n");
