import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

import { dirname, resolve } from "pathe";

import { CATEGORIES, CATEGORISED_TYPES, PAGE_TYPES, isCategory } from "./categories";
import { KIND_TYPE } from "./define";
import { SHARED_BASE, root } from "./load";
import { KEBAB_NAME } from "./regexp/items";

/** Kinds that need no primitive library default to the shared base. */
const SHARED_KINDS = new Set(["hooks", "lib", "themes", "styles"]);

const args = process.argv.slice(2);
// `--category <slug>` or `--category=<slug>`, anywhere in the arguments.
const flag = args.findIndex((arg) => arg === "--category" || arg.startsWith("--category="));
const category =
  flag === -1
    ? undefined
    : args[flag]!.includes("=")
      ? args[flag]!.slice("--category=".length)
      : args[flag + 1];
if (flag !== -1) args.splice(flag, args[flag]!.includes("=") ? 1 : 2);

const [name = "", kind = "ui", base = SHARED_KINDS.has(kind) ? SHARED_BASE : "reka"] = args;
const usage = `usage: pnpm new:component <kebab-name> [${Object.keys(KIND_TYPE).join("|")}] [base: reka|${SHARED_BASE}|<library>] [--category <${Object.keys(CATEGORIES).join("|")}>]`;

const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

if (!KEBAB_NAME.test(name) || !(kind in KIND_TYPE) || !KEBAB_NAME.test(base)) fail(usage);
if (kind === "hooks" && !name.startsWith("use-")) fail("hooks are named use-<thing>");
if (kind !== "themes" && !PAGE_TYPES.has(KIND_TYPE[kind as keyof typeof KIND_TYPE])) {
  fail(`no docs section holds ${kind} items: add one to packages/registry/scripts/categories.ts`);
}
if (category !== undefined && !isCategory(category))
  fail(`unknown category "${category}"\n${usage}`);
if (!category && CATEGORISED_TYPES.has(KIND_TYPE[kind as keyof typeof KIND_TYPE])) {
  fail(`${kind} items need a category: add --category <slug>\n${usage}`);
}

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
  title: "${words.join(" ")}",${category ? `\n  categories: ["${category}"],` : ""}
  description: "TODO: say what ${name} does, in one sentence.",${extra}
});
`;

if (kind === "ui" || kind === "blocks" || kind === "components") {
  await put(
    `${dir}/${Pascal}.vue`,
    `<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { ${Pascal}Props } from "./types";

const props = defineProps<${Pascal}Props>();
</script>

<template>
  <div data-slot="${name}" :class="cn('', props.class)">
    <slot />
  </div>
</template>
`,
  );
  await put(
    `${dir}/types.ts`,
    `import type { HTMLAttributes } from "vue";

// Comment each prop and event: the docs and the MCP server read them from here.
export type ${Pascal}Props = {
  class?: HTMLAttributes["class"];
};
`,
  );
  await put(
    `${dir}/index.ts`,
    `export { default as ${Pascal} } from "./${Pascal}.vue";\nexport type { ${Pascal}Props } from "./types";\n`,
  );
  await put(
    `${dir}/item.ts`,
    item(`
  meta: {
    docs: {
      whenToUse: ["TODO: when to pick this item."],
    },
  },`),
  );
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
    `${dir}/examples/basic.vue`,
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
} else if (kind === "styles") {
  // Tailwind utilities, such as `hitbox`: CSS only, installed into the user's stylesheet.
  await put(`${dir}/${name}.css`, `@utility ${name} {\n  /* TODO */\n}\n`);
  await put(`${dir}/item.ts`, item());
  await put(
    `${dir}/examples/basic.vue`,
    `<template>\n  <div class="${name}">${words.join(" ")}</div>\n</template>\n`,
  );
} else {
  await put(`${dir}/item.ts`, item(`\n  cssVars: { light: {}, dark: {} },`));
}

const next =
  kind === "styles"
    ? ` @import ${dir}/${name}.css in apps/docs/app/assets/css/main.css, and add a page in apps/docs/content/docs/utilities/.`
    : category
      ? ` Add its page in apps/docs/content/docs/${CATEGORIES[category]!.section}/${category}/${name}.md.`
      : "";
process.stdout.write(`Created ${dir}.${next} Then run pnpm check\n`);
