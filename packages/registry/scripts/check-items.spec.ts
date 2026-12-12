import { readFileSync } from "node:fs";

import { resolve } from "pathe";
import { describe, expect, it } from "vitest";

import { findItemFileProblems, relativeImports } from "./check-items";

const files: Record<string, string> = {
  "src/a/A.vue": `<script setup lang="ts">import { x } from "./x";\nimport B from "../b/B";</script>`,
  "src/a/x.ts": `export const x = 1;`,
  "src/a/fill.ts": `export const f = 1;`,
  "src/a/Icon.vue": `<script setup lang="ts">import { f } from "./fill";</script>`,
  "src/b/B.ts": `export default 1;`,
};
const read = (path: string) => files[path];

describe("relativeImports", () => {
  it("reads vue script blocks and ignores bare specifiers", () => {
    expect(relativeImports("src/a/A.vue", files["src/a/A.vue"]!)).toEqual(["./x", "../b/B"]);
    expect(relativeImports("a.ts", `import "vue"; export * from "./y";`)).toEqual(["./y"]);
  });
});

describe("findItemFileProblems", () => {
  it("passes when every relative import is listed", () => {
    const items = [{ name: "a", files: [{ path: "src/a/Icon.vue" }, { path: "src/a/fill.ts" }] }];
    expect(findItemFileProblems(items, read)).toEqual([]);
  });

  it("reports an import of a file on disk that the item does not list", () => {
    const items = [{ name: "a", files: [{ path: "src/a/Icon.vue" }] }];
    expect(findItemFileProblems(items, read)).toMatchObject([
      {
        item: "a",
        file: "src/a/Icon.vue",
        specifier: "./fill",
        resolved: "src/a/fill.ts",
        reason: "unlisted",
      },
    ]);
  });

  it("requires registryDependencies for imports into another item", () => {
    const b = { name: "b", files: [{ path: "src/b/B.ts" }] };
    const a = (deps: string[]) => ({
      name: "a",
      registryDependencies: deps,
      files: [{ path: "src/a/A.vue" }, { path: "src/a/x.ts" }],
    });
    expect(findItemFileProblems([a([]), b], read)).toMatchObject([{ reason: "other-item" }]);
    expect(findItemFileProblems([a(["b"]), b], read)).toEqual([]);
    expect(findItemFileProblems([a(["https://sulaf.dev/r/b.json"]), b], read)).toEqual([]);
  });
});

describe("registry.manual.json", () => {
  it("lists every file its items import", () => {
    const manifest = JSON.parse(
      readFileSync(resolve(import.meta.dirname, "../registry.manual.json"), "utf8"),
    ) as { items: Parameters<typeof findItemFileProblems>[0] };
    const root = resolve(import.meta.dirname, "..");
    const readDisk = (path: string) => {
      try {
        return readFileSync(resolve(root, path), "utf8");
      } catch {
        return undefined;
      }
    };
    expect(findItemFileProblems(manifest.items, readDisk)).toEqual([]);
  });
});
