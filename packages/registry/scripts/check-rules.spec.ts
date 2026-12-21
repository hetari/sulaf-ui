import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

import { dirname, resolve } from "pathe";
import { describe, expect, it } from "vitest";

import { findProblems } from "./check-rules";
import { type ItemInput, defineItem } from "./define";
import type { LoadedItem } from "./load";

const description = "A description that is long enough to pass the length rule.";
const good = `<template><div class="ms-2 rounded-lg text-start" /></template>`;

/** Problems of one `ui` item made of `files`, plus a demo unless `demo` is false. */
function problems(
  files: Record<string, string>,
  { item = {}, demo = true }: { item?: Partial<ItemInput>; demo?: boolean } = {},
) {
  const root = mkdtempSync(resolve(tmpdir(), "check-"));
  const all = { "src/reka/ui/a/A.vue": good, "src/reka/ui/a/index.ts": "export {}", ...files };
  if (demo) Object.assign(all, { "src/reka/ui/a/examples/basic.vue": "<template />" });
  for (const [path, content] of Object.entries(all)) {
    mkdirSync(dirname(resolve(root, path)), { recursive: true });
    writeFileSync(resolve(root, path), content);
  }
  const loaded: LoadedItem = {
    item: defineItem({ name: "a", description, categories: ["inputs"], ...item }),
    type: "registry:ui",
    kind: "ui",
    base: "reka",
    id: "reka/a",
    dir: "src/reka/ui/a",
    files: Object.keys(all)
      .filter((path) => path.startsWith("src/reka/ui/a/") && !path.includes("/examples/"))
      .map((path) => ({ path, type: "registry:ui" })),
  };
  return findProblems({
    root,
    items: [loaded],
    packages: new Set(["reka-ui"]),
    icons: { CheckIcon: { tabler: "IconCheck" } },
  }).join("\n");
}

const script = (code: string) => `<script setup lang="ts">\n${code}\n</script>`;

describe("findProblems", () => {
  it("passes a good item", () => {
    expect(problems({})).toBe("");
  });

  it.each([
    ["an app alias", `import x from "@/lib/x";`, "app alias"],
    [
      "a deep primitive import",
      `import x from "@sulaf/ui/components/ui/button/Button.vue";`,
      "deep import",
    ],
    ["another icon package", `import { X } from "@tabler/icons-vue";`, "@lucide/vue only"],
    ["an unlisted package", `import x from "left-pad";`, "add it to the registry package.json"],
    ["an unshipped file", `import x from "./missing";`, "no file found"],
  ])("rejects %s", (_, code, message) => {
    expect(problems({ "src/reka/ui/a/A.vue": script(code) })).toContain(message);
  });

  it("rejects a physical class unless the line says rtl-ok", () => {
    const vue = (extra: string) => ({
      "src/reka/ui/a/A.vue": `<template><div class="ml-2" />${extra}</template>`,
    });
    expect(problems(vue(""))).toContain("physical direction class");
    expect(problems(vue("<!-- rtl-ok -->"))).toBe("");
  });

  it("rejects a missing demo and a short description", () => {
    expect(problems({}, { demo: false })).toContain("missing demo");
    expect(problems({}, { item: { description: "Too short." } })).toContain("40 to 160");
  });

  it('rejects a demo that imports its item by ".."', () => {
    const demo = (path: string) => ({
      "src/reka/ui/a/examples/types.vue": script(`import type { AProps } from "${path}";`),
    });
    expect(problems(demo(".."))).toContain('not ".."');
    expect(problems(demo("@sulaf/registry/reka/ui/a"))).toBe("");
  });

  it("rejects a name that is not the folder name", () => {
    expect(problems({}, { item: { name: "b" } })).toContain("folder name");
  });

  it("keeps headless files unstyled and asks for a keyboard table", () => {
    const found = problems({ "src/reka/ui/a/useA.ts": `export const c = cn("p-2");` });
    expect(found).toContain("headless");
    expect(found).toContain("a11y.keys");
  });

  it("asks for exactly one known category", () => {
    expect(problems({}, { item: { categories: [] } })).toContain("exactly one category");
    expect(problems({}, { item: { categories: ["widgets"] } })).toContain(
      'unknown category "widgets"',
    );
  });

  it("rejects meta.docs with an unknown shape", () => {
    expect(problems({}, { item: { meta: { docs: { anatomie: "" } } } })).toContain("meta.docs");
  });
});
