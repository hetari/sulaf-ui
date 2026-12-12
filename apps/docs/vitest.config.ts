import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));

export default defineConfig({
  resolve: {
    alias: [
      { find: "~~", replacement: root },
      { find: "~", replacement: resolve(root, "app") },
      { find: "@sulaf/registry", replacement: resolve(root, "../../packages/registry/src") },
    ],
  },
  test: {
    environment: "node",
    include: ["{app,shared,modules,server}/**/*.{test,spec}.ts"],
  },
});
