import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

import { dirname, resolve } from "pathe";

import { KIND_TYPE } from "./define";
import { SHARED_BASE, root } from "./load";
import { KEBAB_NAME } from "./regexp/items";

/** Kinds that need no primitive library default to the shared base. */
const SHARED_KINDS = new Set(["hooks", "lib", "themes", "styles"]);

const [name = "", kind = "ui", base = SHARED_KINDS.has(kind) ? SHARED_BASE : "reka"] =
  process.argv.slice(2);
const usage = `usage: pnpm new:component <kebab-name> [${Object.keys(KIND_TYPE).join("|")}] [base: reka|${SHARED_BASE}|<library>]`;

const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

if (!KEBAB_NAME.test(name) || !(kind in KIND_TYPE) || !KEBAB_NAME.test(base)) fail(usage);
if (kind === "hooks" && !name.startsWith("use-")) fail("hooks are named use-<thing>");

const words = name.split("-").map((word) => word[0]!.toUpperCase() + word.slice(1));
const Pascal = words.join("");
const camel = Pascal[0]!.toLowerCase() + Pascal.slice(1);
const dir = `src/${base}/${kind}/${name}`;
// The kind is not part of an item's id, so a name is taken by any kind of the same base.
const taken = Object.keys(KIND_TYPE)
  .map((other) => `src/${base}/${other}/${name}`)
  .find((path) => existsSync(resolve(root, path)));
if (taken) fail(`${taken} already exists`);

const put = async (path: string, content: string) => {
  const dest = resolve(root, path);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, content, { flag: "wx" });
};

const item = (extra = "") => `import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "${name}",
  title: "${words.join(" ")}",
  description: "TODO: say what ${name} does, in one sentence.",${extra}
});
`;

if (kind === "ui" || kind === "blocks" || kind === "components") {
  await put(
    `${dir}/${Pascal}.vue`,
    `<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import type { HTMLAttributes } from "vue";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();
</script>

<template>
  <div data-slot="${name}" :class="cn('', props.class)">
    <slot />
  </div>
</template>
`,
  );
  await put(`${dir}/index.ts`, `export { default as ${Pascal} } from "./${Pascal}.vue";\n`);
  await put(`${dir}/item.ts`, item());
  await put(
    `${dir}/${Pascal}.spec.ts`,
    `import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import ${Pascal} from "./${Pascal}.vue";

describe("${Pascal}", () => {
  it("renders its slot", () => {
    const wrapper = mount(${Pascal}, { slots: { default: "hello" } });
    expect(wrapper.text()).toContain("hello");
  });
});
`,
  );
  await put(
    `src/${base}/examples/${name}/basic.vue`,
    `<script setup lang="ts">
import { ${Pascal} } from "@sulaf/registry/${base}/${kind}/${name}";
</script>

<template>
  <${Pascal}>${words.join(" ")}</${Pascal}>
</template>
`,
  );
} else if (kind === "hooks" || kind === "lib") {
  await put(`${dir}/${camel}.ts`, `export function ${camel}() {\n  // TODO\n}\n`);
  await put(`${dir}/index.ts`, `export { ${camel} } from "./${camel}";\n`);
  await put(`${dir}/item.ts`, item());
} else {
  await put(`${dir}/item.ts`, item(`\n  cssVars: { light: {}, dark: {} },`));
}

process.stdout.write(`Created ${dir}. Next: edit it, then run pnpm check\n`);
