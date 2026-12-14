import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { projects: ["apps/docs", "packages/registry", "packages/transforms", "packages/ui"] },
});
