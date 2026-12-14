/** Guard: one installed copy of each package that breaks when it is duplicated. */
import { execFileSync } from "node:child_process";

const SINGLETONS = ["vue", "reka-ui", "@vueuse/core", "tailwindcss"];
/** Majors that a third party pins for itself. Ours come from the catalog. */
const ACCEPTED: Record<string, string[]> = {
  // 12 comes from vue-input-otp, 14 from reka-ui.
  "@vueuse/core": ["12", "14"],
};

const lines = execFileSync("pnpm", ["ls", "--recursive", "--depth", "Infinity", "--parseable"], {
  encoding: "utf8",
  maxBuffer: 256 * 1024 * 1024,
}).split("\n");
// `…/node_modules/.pnpm/vue@3.5.0_typescript@5.9.0/node_modules/vue` -> `vue@3.5.0_typescript@5.9.0`.
// A second peer variant is a second copy, so the whole folder name counts.
const copies = new Set(lines.map((line) => line.split("/.pnpm/")[1]?.split("/")[0] ?? ""));

const errors: string[] = [];
for (const name of SINGLETONS) {
  const prefix = `${name.replace("/", "+")}@`;
  const found = [...copies].filter((copy) => copy.startsWith(prefix));
  const counted = found.filter(
    (copy) => !ACCEPTED[name]?.includes(copy.slice(prefix.length).split(".")[0]!),
  );
  // Zero means the output format changed, and then this guard checks nothing.
  if (counted.length !== 1) {
    errors.push(`${name}: expected one copy, found ${found.join(", ") || "none"}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  console.error("Fix with a catalog bump, `pnpm dedupe` or `overrides`. See `pnpm why <pkg> -r`.");
  process.exit(1);
}
process.stdout.write("singleton check OK\n");
