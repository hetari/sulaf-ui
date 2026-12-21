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

const loaded = (name: string, files: string[], input = {}, base = "shared"): LoadedItem => ({
  item: defineItem({ name, ...input }),
  type: "registry:lib",
  kind: "lib",
  base,
  id: base === "shared" ? name : `${base}/${name}`,
  dir: `src/${base}/lib/${name}`,
  files: files.map((file) => ({ path: `src/${base}/lib/${name}/${file}`, type: "registry:lib" })),
});

const options = { baseUrl: "https://x.dev/r", homepage: "https://x.dev" };

describe("stageRegistry", () => {
  it("derives dependencies from the imports, with siblings as URLs", async () => {
    const root = fixture({
      "src/shared/lib/a/index.ts": `import { useX } from "@vueuse/core";
import { ref } from "vue";
import { useRuntimeConfig } from "nuxt/app";
import { Button } from "@sulaf/ui/components/ui/button";
import { b } from "../b";`,
      "src/shared/lib/b/index.ts": "export const b = 1;",
    });
    const items = [
      loaded("a", ["index.ts"], {
        dependencies: ["extra"],
        registryDependencies: ["@sulaf/b", "card"],
      }),
      loaded("b", ["index.ts"]),
    ];

    const { registries } = await stageRegistry({ root, items, build: async () => {}, ...options });
    const { manifest } = registries[0]!;

    expect(manifest.items[0]!.dependencies).toEqual(["@vueuse/core", "extra"]);
    expect(manifest.items[0]!.registryDependencies).toEqual([
      "button",
      "card",
      "https://x.dev/r/b.json",
    ]);
  });

  it("lets a versioned extra replace the imported name", async () => {
    const root = fixture({ "src/shared/lib/a/index.ts": `import { z } from "zod";` });
    const items = [loaded("a", ["index.ts"], { dependencies: ["zod@^4.6.5"] })];

    const { registries } = await stageRegistry({ root, items, build: async () => {}, ...options });

    expect(registries[0]!.manifest.items[0]!.dependencies).toEqual(["zod@^4.6.5"]);
  });

  it("merges css files into item.css, drops them from files, and calls build", async () => {
    const root = fixture({
      "src/shared/lib/a/a.ts": "export const a = 1;",
      "src/shared/lib/a/one.css": "@keyframes k { from { opacity: 0 } }",
      "src/shared/lib/a/two.css": "@keyframes k { to { opacity: 1 } }",
    });
    const build = vi.fn(async () => {});

    const { registries } = await stageRegistry({
      root,
      items: [loaded("a", ["a.ts", "one.css", "two.css"])],
      build,
      ...options,
    });
    const { manifest, stageDir, outDir } = registries[0]!;

    expect(build).toHaveBeenCalledWith(stageDir, outDir);
    expect(outDir).toBe(resolve(root, "dist/r"));
    expect(manifest.items[0]!.files.map((f) => f.path)).toEqual(["src/lib/a/a.ts"]);
    expect(manifest.items[0]!.css).toMatchObject({
      "@keyframes k": { from: { opacity: "0" }, to: { opacity: "1" } },
    });
    expect(readFileSync(resolve(stageDir, "src/lib/a/a.ts"), "utf8")).toContain("export const a");
  });

  it("builds each base into its own folder, with base siblings under /r/<base>/", async () => {
    const root = fixture({
      "src/shared/lib/a/index.ts": "export const a = 1;",
      "src/reka/lib/a/index.ts": `import { a } from "../../../shared/lib/a";\nimport { b } from "../b";`,
      "src/reka/lib/b/index.ts": "export const b = 1;",
    });
    const build = vi.fn(async (_stageDir: string, _outDir: string) => {});
    const { registries } = await stageRegistry({
      root,
      items: [
        loaded("a", ["index.ts"]),
        loaded("a", ["index.ts"], {}, "reka"),
        loaded("b", ["index.ts"], {}, "reka"),
      ],
      build,
      ...options,
    });
    const reka = registries.find((registry) => registry.base === "reka")!;

    expect(registries.map((registry) => registry.base)).toEqual(["reka", "shared"]);
    expect(build.mock.calls.map(([, outDir]) => outDir)).toEqual([
      resolve(root, "dist/r"),
      resolve(root, "dist/r/reka"),
    ]);
    expect(reka.manifest.items[0]!.registryDependencies).toEqual([
      "https://x.dev/r/a.json",
      "https://x.dev/r/reka/b.json",
    ]);
    expect(reka.manifest.items[0]!.files.map((f) => f.path)).toEqual(["src/lib/a/index.ts"]);
    expect(readFileSync(resolve(reka.stageDir, "src/lib/a/index.ts"), "utf8")).toContain(
      "@/registry/sulaf/lib/b",
    );
  });

  it("refuses to stage an item that imports an unlisted file, without building", async () => {
    const root = fixture({
      "src/shared/lib/a/a.ts": 'import "./b";',
      "src/shared/lib/a/b.ts": "export {}",
    });
    const build = vi.fn(async () => {});

    await expect(
      stageRegistry({ root, items: [loaded("a", ["a.ts"])], build, ...options }),
    ).rejects.toThrow("do not ship");
    expect(build).not.toHaveBeenCalled();
  });
});
