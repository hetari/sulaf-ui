import vue from "@vitejs/plugin-vue";
import { resolve } from "pathe";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@sulaf/ui": resolve(import.meta.dirname, "../ui/src"),
      "@sulaf/registry": resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/components/**/*.spec.ts", "scripts/**/*.spec.ts"],
  },
});
