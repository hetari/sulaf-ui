import { mkdir, writeFile } from "node:fs/promises";

import { resolve } from "pathe";

import {
  type AgentIndexEntry,
  type AgentItem,
  type AgentSections,
  type ComponentApi,
  type Example,
  type ItemApi,
  type ItemReference,
  type MemberApi,
  SECTION_TITLES,
} from "./agent-schema";
import { CATEGORIES } from "./categories";
import type { ItemDocs } from "./docs-schema";
import { importPath } from "./examples";
import type { LoadedItem } from "./load";

export type AgentFilesOptions = {
  items: LoadedItem[];
  distDir: string;
  baseUrl: string;
  apis: Map<string, ItemApi>;
  examplesOf: (item: LoadedItem) => Example[];
  /** What the CLI installs with each item, by item id. */
  dependencies: Map<string, { dependencies: string[]; registryDependencies: string[] }>;
};

const docsOf = ({ item }: LoadedItem) => (item.meta?.docs ?? {}) as ItemDocs;
const title = ({ item }: LoadedItem) => item.title ?? item.name;
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows].map((cells) => `| ${cells.join(" | ")} |`);
const cell = (value: string) => value.replaceAll("|", "\\|");
/** Inline code. Two backticks hold a value that has one, such as a template literal. */
const code = (value: string) =>
  value.includes("`") ? `\`\` ${cell(value)} \`\`` : `\`${cell(value)}\``;
const fence = (language: string, text: string) => `\`\`\`${language}\n${text}\n\`\`\``;
const list = (values: string[]) => values.map((value) => `- ${value}`).join("\n");
const blocks = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join("\n\n");

/** A table of events, slots or exposed members. The description column shows only if one has text. */
function members(head: [string, string], rows: MemberApi[]) {
  if (!rows.length) return undefined;
  const described = rows.some((row) => row.description);
  return table(
    described ? [...head, "Description"] : head,
    rows.map((row) => [
      code(row.name),
      row.type === "{}" || row.type === "any" || !row.type ? "—" : code(row.type),
      ...(described ? [cell(row.description) || "—"] : []),
    ]),
  ).join("\n");
}

function componentReference(component: ComponentApi) {
  const { props, acceptsClass } = component;
  const rows = props.map((prop) => [
    code(prop.name),
    code(prop.type),
    prop.required ? "Required" : prop.default ? code(prop.default) : "—",
    cell(prop.description) || "—",
  ]);
  if (acceptsClass) rows.push(["`class`", "`string`", "—", "Classes, merged with `cn()`."]);
  return blocks(
    `### ${component.name}`,
    rows.length > 0 && table(["Prop", "Type", "Default", "Description"], rows).join("\n"),
    members(["Event", "Payload"], component.events),
    members(["Slot", "Props"], component.slots),
    members(["Exposed", "Type"], component.exposed),
    !rows.length &&
      !component.events.length &&
      !component.slots.length &&
      "It has no props, events or slots of its own.",
  );
}

/** `import { A } from "..."` for the values, and `import type` for the types. */
function packageExports(loaded: LoadedItem, { exports }: ItemApi) {
  const path = importPath(loaded);
  if (!path) return undefined;
  const line = (keyword: string, names: string[]) => {
    if (!names.length) return undefined;
    const sorted = [...names].sort();
    const short = `${keyword} { ${sorted.join(", ")} } from "${path}";`;
    return short.length <= 100
      ? short
      : `${keyword} {\n${sorted.map((name) => `  ${name},`).join("\n")}\n} from "${path}";`;
  };
  const text = blocks(line("import", exports.values), line("import type", exports.types));
  return text ? fence("typescript", text) : undefined;
}

/** The API of an item as Markdown. `::api-reference` puts the same text in a docs page. */
function apiReference(loaded: LoadedItem, api: ItemApi) {
  if (api.utilities.length) {
    return blocks(
      "### Tailwind utilities",
      api.utilities.map((name) => `- ${code(name)}`).join("\n"),
    );
  }
  const exported = packageExports(loaded, api);
  if (!exported) return undefined;
  return blocks(
    ...api.components.map(componentReference),
    ...api.functions.map((fn) =>
      blocks(`### ${fn.name}`, fn.description, fence("typescript", `${fn.name}: ${fn.type}`)),
    ),
    api.types.length > 0 &&
      blocks(
        "### Types",
        fence(
          "typescript",
          api.types
            .map(({ type, description }) => (description ? `/** ${description} */\n${type}` : type))
            .join("\n\n"),
        ),
      ),
    "### Package exports",
    exported,
  );
}

function sectionsOf(
  loaded: LoadedItem,
  { apis, baseUrl, dependencies }: AgentFilesOptions,
  examples: Example[],
): AgentSections {
  const docs = docsOf(loaded);
  const api = apis.get(loaded.id);
  const installs = dependencies.get(loaded.id);
  const others = examples.slice(1).map((example) => example.name);
  return {
    overview: blocks(
      loaded.item.description,
      docs.whenToUse && `When to use it:\n\n${list(docs.whenToUse)}`,
      docs.avoid && `When not to:\n\n${list(docs.avoid)}`,
    ),
    installation: blocks(
      fence("bash", `npx shadcn-vue@latest add ${baseUrl}/${loaded.id}.json`),
      "The project needs shadcn-vue (a `components.json`). The CLI copies the source into the project and installs what it needs. Import paths below use the default aliases.",
      (installs?.dependencies.length ?? 0) > 0 &&
        `npm packages: ${installs!.dependencies.map((name) => `\`${name}\``).join(", ")}`,
      (installs?.registryDependencies.length ?? 0) > 0 &&
        `Registry items: ${installs!.registryDependencies.map((name) => `\`${name}\``).join(", ")}`,
    ),
    layout: docs.anatomy && fence("vue", docs.anatomy),
    api: api && apiReference(loaded, api),
    styling: docs.dataAttributes?.length
      ? table(
          ["Part", "Attribute", "Values"],
          docs.dataAttributes.map((a) => [a.part, `\`${a.name}\``, cell(a.values)]),
        ).join("\n")
      : undefined,
    accessibility: docs.a11y?.keys.length
      ? blocks(
          `Follows ${docs.a11y.pattern}`,
          table(
            ["Key", "Description"],
            docs.a11y.keys.map((k) => [`\`${k.key}\``, cell(k.description)]),
          ).join("\n"),
        )
      : undefined,
    example:
      examples[0] &&
      blocks(
        fence("vue", examples[0].code),
        others.length > 0 && `More examples: ${others.map((name) => `\`${name}\``).join(", ")}`,
      ),
  };
}

const page = (entry: AgentItem) =>
  `${blocks(
    `# ${entry.title}`,
    ...Object.entries(SECTION_TITLES).map(([key, heading]) => {
      const text = entry.sections[key as keyof AgentSections];
      return text && `## ${heading}\n\n${text}`;
    }),
  )}\n`;

/** Write what agents and the docs read, from the same items the registry is built from. */
export async function emitAgentFiles(options: AgentFilesOptions) {
  const { distDir, baseUrl, apis, examplesOf } = options;
  const all = [...options.items].sort((a, b) => a.id.localeCompare(b.id));
  const write = async (path: string, content: string) => {
    const dest = resolve(distDir, path);
    await mkdir(resolve(dest, ".."), { recursive: true });
    await writeFile(dest, content);
  };
  const json = (value: unknown) => JSON.stringify(value, null, 2);

  const agentItems = all.map((loaded): AgentItem => {
    const docs = docsOf(loaded);
    const examples = examplesOf(loaded);
    const category = loaded.item.categories?.[0];
    const api = apis.get(loaded.id);
    return {
      id: loaded.id,
      title: title(loaded),
      kind: loaded.kind,
      ...(category && CATEGORIES[category] ? { category } : {}),
      description: loaded.item.description ?? "",
      whenToUse: docs.whenToUse ?? [],
      avoid: docs.avoid ?? [],
      exports: api?.exports.values ?? [],
      sections: sectionsOf(loaded, options, examples),
      examples,
    };
  });
  const index = agentItems.map(
    ({ sections: _sections, examples: _examples, ...entry }): AgentIndexEntry => entry,
  );
  const rows = all.map((i) => [`\`${i.id}\``, i.kind, cell(i.item.description ?? "")]);
  // `/md/` sits beside `/r/` on the same host.
  const pages = `${baseUrl.slice(0, baseUrl.lastIndexOf("/"))}/md`;

  await Promise.all([
    ...agentItems.map((entry) => write(`md/${entry.id}.md`, page(entry))),
    write(
      "md/index.md",
      `# Sulaf items\n\nEach page has the install command, the API read from the source, and an example.\n\n${index.map((entry) => `- [${entry.title}](${pages}/${entry.id}.md): ${entry.description}`).join("\n")}\n`,
    ),
    write(
      "skill/items.md",
      `# Sulaf items (generated; do not edit)\n\nInstall one with \`npx shadcn-vue@latest add @sulaf/<id>\`.\n\n${table(["Id", "Kind", "Description"], rows).join("\n")}\n`,
    ),
    // `dist/docs` stays in place while a build runs, so a dev server can always read it.
    ...agentItems.map((entry) => write(`docs/agent/${entry.id}.json`, json(entry))),
    write("docs/agent/index.json", json(index)),
    write("docs/item-api.json", json(Object.fromEntries(apis))),
    // What `::api-reference` and `::package-exports` put in a docs page.
    write(
      "docs/item-reference.json",
      json(
        Object.fromEntries(
          all.map((loaded): [string, ItemReference] => {
            const api = apis.get(loaded.id)!;
            return [
              loaded.id,
              { api: apiReference(loaded, api), exports: packageExports(loaded, api) },
            ];
          }),
        ),
      ),
    ),
    write("docs/item-docs.json", json(Object.fromEntries(all.map((i) => [i.id, docsOf(i)])))),
  ]);
}
