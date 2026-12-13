import { writeFile } from "node:fs/promises";

import { execa } from "execa";
import { resolve } from "pathe";

import { emitAgentFiles } from "./emit-agent-files";
import { loadItems, root } from "./load";
import { stageRegistry } from "./staging";

const url = process.env.SULAF_REGISTRY_URL ?? "https://sulaf.dev/r";
// A trailing slash would double up in every item URL.
const baseUrl = url.endsWith("/") ? url.slice(0, -1) : url;

const items = await loadItems();

const { manifest } = await stageRegistry({
  root,
  items,
  baseUrl,
  homepage: process.env.SULAF_HOMEPAGE ?? "https://sulaf.dev",
  build: async (cwd) => {
    await execa("shadcn-vue", ["build", "registry.json", "--output", "../r"], {
      cwd,
      preferLocal: true,
      stdio: "inherit",
    });
  },
});

await writeFile(
  resolve(root, "dist/r/index.json"),
  JSON.stringify(
    manifest.items.map(({ name, type, title, description }) => ({
      name,
      type,
      title,
      description,
    })),
    null,
    2,
  ),
);
await emitAgentFiles(items, resolve(root, "dist"), baseUrl);
