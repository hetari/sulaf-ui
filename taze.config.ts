import { defineConfig } from "taze";

// See docs/adr/0009-dependency-updates.md.
export default defineConfig({
  maturityPeriod: 3,
  requestTimeout: 30000,
  packageMode: {
    // The main catalog stays on 3 while @vee-validate/zod needs it.
    zod: "ignore",
  },
});
