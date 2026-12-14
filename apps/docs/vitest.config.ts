import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

import { fromRoot } from "./shared/from-root";
import { REGISTRY_SRC } from "./shared/repo-paths";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));

export default defineConfig({
  resolve: {
    alias: [
      { find: "~~", replacement: root },
      { find: "~", replacement: resolve(root, "app") },
      { find: "@sulaf/registry", replacement: fromRoot(REGISTRY_SRC) },
    ],
  },
  test: {
    environment: "node",
    include: ["{app,shared,modules,server}/**/*.{test,spec}.ts"],
  },
});
