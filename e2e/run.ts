import { execFileSync, execSync } from "node:child_process";
import { rmSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const fixture = resolve(import.meta.dirname, "fixtures/nuxt");
const dist = resolve(root, "packages/registry/dist/r");
const shadcn = resolve(root, "packages/registry/node_modules/.bin/shadcn-vue");

/**
 * Items installed from staged `dist/r` JSON. Items whose `registryDependencies` name another
 * sulaf item (github-stars-nuxt) are left out: the URL points at the published site, not the local
 * files.
 */
const ITEMS = ["hello-world", "github-stars", "border-beam", "use-is-mac"];

// 1. Stage the registry exactly as published.
execSync("pnpm --filter @sulaf/registry run build", { cwd: root, stdio: "inherit" });

// 2. Start from an empty fixture: nothing generated is committed.
rmSync(resolve(fixture, "app/components"), { recursive: true, force: true });
rmSync(resolve(fixture, "app/composables"), { recursive: true, force: true });
execSync("pnpm install", { cwd: fixture, stdio: "inherit" });

// 3. Install through the real CLI, then build the app that uses the result.
execFileSync(
  shadcn,
  ["add", ...ITEMS.map((n) => resolve(dist, `${n}.json`)), "--yes", "--overwrite"],
  {
    cwd: fixture,
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_OPTIONS: [
        process.env.NODE_OPTIONS,
        "--network-family-autoselection-attempt-timeout=5000",
      ]
        .filter(Boolean)
        .join(" "),
    },
  },
);
execSync("pnpm run build", { cwd: fixture, stdio: "inherit" });
