import { writeFile } from "node:fs/promises";

import { execa } from "execa";
import { resolve } from "pathe";

import { siteConfig } from "../../../apps/docs/app/lib/siteConfig";
import { readApis, readPrimitives } from "./api";
import { emitAgentFiles } from "./emit-agent-files";
import { createExampleReader } from "./examples";
import { loadItems, root } from "./load";
import { stageRegistry } from "./staging";

const url = process.env.SULAF_REGISTRY_URL ?? `${siteConfig.url}/r`;
// A trailing slash would double up in every item URL.
const baseUrl = url.endsWith("/") ? url.slice(0, -1) : url;
const homepage = process.env.SULAF_HOMEPAGE ?? siteConfig.url;

const items = await loadItems();

const { registries } = await stageRegistry({
  root,
  items,
  baseUrl,
  homepage,
  build: async (cwd, output) => {
    await execa("shadcn-vue", ["build", "registry.json", "--output", output], {
      cwd,
      preferLocal: true,
      stdio: "inherit",
    });
  },
});

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
const built = registries.flatMap(({ manifest, loaded }) =>
  manifest.items.map((entry, i) => ({ entry, loaded: loaded[i]! })),
);

// Every item of every base. `id` is the path under /r/ without `.json`.
await writeFile(
  resolve(root, "dist/r/index.json"),
  json(
    built.map(
      ({ entry: { name, type, title, description, categories }, loaded: { id, base } }) => ({
        id,
        name,
        base,
        type,
        title,
        description,
        categories,
      }),
    ),
  ),
);
// `shadcn-vue search @sulaf` reads `/r/registry.json`, which the shared build wrote with only its
// own items. List every base there, named by id so `@sulaf/<id>` resolves to `/r/<id>.json`.
await writeFile(
  resolve(root, "dist/r/registry.json"),
  json({
    $schema: "https://shadcn-vue.com/schema/registry.json",
    name: "sulaf",
    homepage,
    items: built.map(({ entry, loaded }) => ({ ...entry, name: loaded.id })),
  }),
);

// Last, because it loads the types of every item. In dev, the registry is already served by now.
const apis = readApis(items);
await emitAgentFiles({
  items,
  distDir: resolve(root, "dist"),
  baseUrl,
  apis,
  examplesOf: createExampleReader(items, apis, readPrimitives()),
  dependencies: new Map(built.map(({ entry, loaded }) => [loaded.id, entry])),
});
