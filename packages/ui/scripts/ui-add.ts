import { existsSync, readFileSync, writeFileSync } from "node:fs";

import { addUpstream, upstreamList as listFile } from "./shadcn";

const names = process.argv.slice(2);
if (!names.length) {
  console.error("usage: pnpm ui:add <component> [more...]");
  process.exit(1);
}

await addUpstream(names);

const current = existsSync(listFile)
  ? readFileSync(listFile, "utf8").split("\n").filter(Boolean)
  : [];
writeFileSync(listFile, `${[...new Set([...current, ...names])].sort().join("\n")}\n`);

console.warn(
  '\nNow: replace any new dependency range with "catalog:" (or add it to the catalog), then pnpm install.',
);
