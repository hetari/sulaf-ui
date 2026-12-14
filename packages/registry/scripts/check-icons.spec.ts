import { readFileSync } from "node:fs";

import { resolve } from "pathe";
import { describe, expect, it } from "vitest";

import { type IconMap, iconProblems } from "./check-icons";

const root = resolve(import.meta.dirname, "..");
const readJson = (path: string) => JSON.parse(readFileSync(resolve(root, path), "utf8"));
const map = readJson("scripts/icon-map.json") as IconMap;

const vue = (name: string, template: string) =>
  `<script setup lang="ts">\nimport { ${name} } from "@lucide/vue";\n</script>\n<template>${template}</template>`;

describe("iconProblems", () => {
  it("accepts a mapped icon used as a tag", () => {
    expect(iconProblems("A.vue", vue("CheckIcon", `<CheckIcon class="size-4" />`), map)).toEqual(
      [],
    );
  });

  it("rejects an icon the CLI cannot translate", () => {
    const code = vue("FlameKindlingIcon", `<FlameKindlingIcon />`);
    expect(iconProblems("A.vue", code, map)).toEqual([
      "FlameKindlingIcon has no tabler equivalent",
    ]);
  });

  it("rejects references the CLI does not rename", () => {
    for (const template of [`<component :is="CheckIcon" />`, `<check-icon />`]) {
      expect(iconProblems("A.vue", vue("CheckIcon", template), map)).toEqual([
        "use CheckIcon only as a <CheckIcon> tag",
      ]);
    }
  });

  it("rejects aliases, .ts imports and other icon packages", () => {
    expect(iconProblems("A.vue", vue("CheckIcon as Tick", `<Tick />`), map)).not.toEqual([]);
    expect(iconProblems("a.ts", `import { CheckIcon } from "@lucide/vue";`, map)).not.toEqual([]);
    expect(iconProblems("a.ts", `import * as i from "@lucide/vue";`, map)).not.toEqual([]);
    expect(iconProblems("a.ts", `import { IconX } from "@tabler/icons-vue";`, map)).not.toEqual([]);
  });
});
