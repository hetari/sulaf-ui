import { fileURLToPath } from "node:url";

/** Absolute path of a repo-root path. Node only. */
export const fromRoot = (path: string) =>
  // apps/docs/shared -> repo root is three levels up
  fileURLToPath(new URL(`../../../${path}`, import.meta.url));
