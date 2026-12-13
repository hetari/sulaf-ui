import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

import { dirname, resolve } from "pathe";
import { describe, expect, it, vi } from "vitest";

import { defineItem } from "./define";
import type { LoadedItem } from "./load";
import { stageRegistry } from "./staging";

function fixture(files: Record<string, string>) {
  const root = mkdtempSync(resolve(tmpdir(), "stage-"));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(resolve(root, path)), { recursive: true });
    writeFileSync(resolve(root, path), content);
  }
  return root;
}

const loaded = (name: string, files: string[], input = {}): LoadedItem => ({
  item: defineItem({ name, ...input }),
  type: "registry:lib",
  kind: "lib",
  dir: `src/lib/${name}`,
  files: files.map((file) => ({ path: `src/lib/${name}/${file}`, type: "registry:lib" })),
});

const options = { baseUrl: "https://x.dev/r", homepage: "https://x.dev" };

describe("stageRegistry", () => {
  it("derives dependencies from the imports, with siblings as URLs", async () => {
    const root = fixture({
      "src/lib/a/index.ts": `import { useX } from "@vueuse/core";
import { ref } from "vue";
import { useRuntimeConfig } from "nuxt/app";
import { Button } from "@sulaf/ui/components/ui/button";
import { b } from "../b";`,
      "src/lib/b/index.ts": "export const b = 1;",
    });
    const items = [
      loaded("a", ["index.ts"], {
        dependencies: ["extra"],
        registryDependencies: ["@sulaf/b", "card"],
      }),
      loaded("b", ["index.ts"]),
    ];

    const { manifest } = await stageRegistry({ root, items, build: async () => {}, ...options });

    expect(manifest.items[0]!.dependencies).toEqual(["@vueuse/core", "extra"]);
    expect(manifest.items[0]!.registryDependencies).toEqual([
      "button",
      "card",
      "https://x.dev/r/b.json",
    ]);
  });

  it("merges css files into item.css, drops them from files, and calls build", async () => {
    const root = fixture({
      "src/lib/a/a.ts": "export const a = 1;",
      "src/lib/a/one.css": "@keyframes k { from { opacity: 0 } }",
      "src/lib/a/two.css": "@keyframes k { to { opacity: 1 } }",
    });
    const build = vi.fn(async () => {});

    const { manifest, stageDir } = await stageRegistry({
      root,
      items: [loaded("a", ["a.ts", "one.css", "two.css"])],
      build,
      ...options,
    });

    expect(build).toHaveBeenCalledWith(stageDir);
    expect(manifest.items[0]!.files.map((f) => f.path)).toEqual(["src/lib/a/a.ts"]);
    expect(manifest.items[0]!.css).toMatchObject({
      "@keyframes k": { from: { opacity: "0" }, to: { opacity: "1" } },
    });
    expect(readFileSync(resolve(stageDir, "src/lib/a/a.ts"), "utf8")).toContain("export const a");
  });

  it("refuses to stage an item that imports an unlisted file, without building", async () => {
    const root = fixture({ "src/lib/a/a.ts": 'import "./b";', "src/lib/a/b.ts": "export {}" });
    const build = vi.fn(async () => {});

    await expect(
      stageRegistry({ root, items: [loaded("a", ["a.ts"])], build, ...options }),
    ).rejects.toThrow("do not ship");
    expect(build).not.toHaveBeenCalled();
  });
});
