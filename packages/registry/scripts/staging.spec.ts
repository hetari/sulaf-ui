import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

import { dirname, resolve } from "pathe";
import { describe, expect, it, vi } from "vitest";

import { stageRegistry } from "./staging";

function fixture(files: Record<string, string>, items: unknown[]) {
  const root = mkdtempSync(resolve(tmpdir(), "stage-"));
  for (const [path, content] of Object.entries({
    ...files,
    "registry.manual.json": JSON.stringify({ items }),
  })) {
    mkdirSync(dirname(resolve(root, path)), { recursive: true });
    writeFileSync(resolve(root, path), content);
  }
  return root;
}

describe("stageRegistry", () => {
  it("merges multiple css files deeply, drops them from files, and calls build", async () => {
    const root = fixture(
      {
        "a/a.ts": "export const a = 1;",
        "a/one.css": "@keyframes k { from { opacity: 0 } }\n.x { color: red }",
        "a/two.css": "@keyframes k { to { opacity: 1 } }\n.y { color: blue }",
      },
      [
        {
          name: "a",
          files: [
            { path: "a/a.ts", type: "registry:lib" },
            { path: "a/one.css", type: "registry:style" },
            { path: "a/two.css", type: "registry:style" },
          ],
        },
      ],
    );
    const build = vi.fn(async () => {});

    const { manifest, stageDir } = await stageRegistry({ root, build });

    expect(build).toHaveBeenCalledWith(stageDir);
    expect(manifest.items[0]!.files.map((f) => f.path)).toEqual(["a/a.ts"]);
    expect(manifest.items[0]!.css).toMatchObject({
      "@keyframes k": { from: { opacity: "0" }, to: { opacity: "1" } },
      ".x": { color: "red" },
      ".y": { color: "blue" },
    });
    expect(readFileSync(resolve(stageDir, "a/a.ts"), "utf8")).toContain("export const a");
    expect(JSON.parse(readFileSync(resolve(stageDir, "registry.json"), "utf8")).items).toHaveLength(
      1,
    );
  });

  it("refuses to stage an item that imports an unlisted file, without building", async () => {
    const root = fixture({ "a/a.ts": 'import "./b";', "a/b.ts": "export {}" }, [
      { name: "a", files: [{ path: "a/a.ts", type: "registry:lib" }] },
    ]);
    const build = vi.fn(async () => {});

    await expect(stageRegistry({ root, build })).rejects.toThrow("do not ship");
    expect(build).not.toHaveBeenCalled();
  });
});
