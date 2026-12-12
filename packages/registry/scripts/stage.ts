import { execa } from "execa";
import { resolve } from "pathe";

import { stageRegistry } from "./staging";

await stageRegistry({
  root: resolve(import.meta.dirname, ".."),
  // eslint-disable-next-line no-console
  log: console.log,
  build: async (cwd) => {
    await execa("shadcn-vue", ["build", "registry.json", "--output", "../r"], {
      cwd,
      preferLocal: true,
      stdio: "inherit",
    });
  },
});
