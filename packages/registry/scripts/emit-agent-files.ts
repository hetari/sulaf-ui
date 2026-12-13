import { mkdir, writeFile } from "node:fs/promises";

import { resolve } from "pathe";

import type { ItemDocs } from "./docs-schema";
import type { LoadedItem } from "./load";

const docsOf = ({ item }: LoadedItem) => (item.meta?.docs ?? {}) as ItemDocs;
const title = ({ item }: LoadedItem) => item.title ?? item.name;
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows].map((cells) => `| ${cells.join(" | ")} |`);
const cell = (value: string) => value.replaceAll("|", "\\|");

/** The Markdown page of one item. */
function page(loaded: LoadedItem, baseUrl: string): string {
  const docs = docsOf(loaded);
  const lines = [
    `# ${title(loaded)}`,
    "",
    loaded.item.description ?? "",
    "",
    "## Installation",
    "",
    "```bash",
    `npx shadcn-vue@latest add ${baseUrl}/${loaded.item.name}.json`,
    "```",
  ];
  if (docs.anatomy) lines.push("", "## Layout", "", "```vue", docs.anatomy, "```");
  if (docs.dataAttributes?.length) {
    lines.push(
      "",
      "## Data attributes",
      "",
      ...table(
        ["Part", "Attribute", "Values"],
        docs.dataAttributes.map((a) => [a.part, `\`${a.name}\``, cell(a.values)]),
      ),
    );
  }
  if (docs.a11y?.keys.length) {
    lines.push(
      "",
      "## Keyboard interactions",
      "",
      ...table(
        ["Key", "Description"],
        docs.a11y.keys.map((k) => [`\`${k.key}\``, cell(k.description)]),
      ),
    );
  }
  return `${lines.join("\n")}\n`;
}

/** Write what agents and the docs read, from the same items the registry is built from. */
export async function emitAgentFiles(items: LoadedItem[], distDir: string, baseUrl: string) {
  const all = [...items].sort((a, b) => a.item.name.localeCompare(b.item.name));
  const origin = new URL(baseUrl).origin;
  const write = async (path: string, content: string) => {
    const dest = resolve(distDir, path);
    await mkdir(resolve(dest, ".."), { recursive: true });
    await writeFile(dest, content);
  };

  const links = all.map(
    (i) => `- [${title(i)}](${origin}/md/${i.item.name}.md): ${i.item.description ?? ""}`,
  );
  const rows = all.map((i) => [`\`${i.item.name}\``, i.kind, cell(i.item.description ?? "")]);

  await Promise.all([
    ...all.map((i) => write(`md/${i.item.name}.md`, page(i, baseUrl))),
    write(
      "site/llms.txt",
      `# Sulaf\n\n> Vue and Nuxt components, blocks, hooks and themes you install with the shadcn-vue CLI.\n\n## Items\n\n${links.join("\n")}\n`,
    ),
    write("site/llms-full.txt", all.map((i) => page(i, baseUrl)).join("\n---\n\n")),
    write(
      "skill/items.md",
      `# Sulaf items (generated; do not edit)\n\n${table(["Name", "Kind", "Description"], rows).join("\n")}\n`,
    ),
    write(
      "docs/item-docs.json",
      JSON.stringify(Object.fromEntries(all.map((i) => [i.item.name, docsOf(i)])), null, 2),
    ),
  ]);
}
