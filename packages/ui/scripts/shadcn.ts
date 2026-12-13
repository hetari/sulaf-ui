import { resolve } from "node:path";

import { execa } from "execa";

export const root = resolve(import.meta.dirname, "..");
export const upstreamList = resolve(root, "UPSTREAM.txt");

/** Runs `shadcn-vue add <names> --yes --overwrite` in the ui package. */
export async function addUpstream(names: string[]): Promise<void> {
  const nodeOptions = [
    process.env.NODE_OPTIONS,
    "--network-family-autoselection-attempt-timeout=5000",
  ]
    .filter(Boolean)
    .join(" ");
  await execa("shadcn-vue", ["add", ...names, "--yes", "--overwrite"], {
    cwd: root,
    preferLocal: true,
    stdio: "inherit",
    env: { ...process.env, NODE_OPTIONS: nodeOptions },
  });
}
