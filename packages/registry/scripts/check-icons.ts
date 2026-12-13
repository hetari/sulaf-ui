import { LUCIDE_IMPORT, OTHER_ICON_PACKAGE, TAG, WHITESPACE, WORD } from "./regexp/icons";

export type IconMap = Record<string, Record<string, string>>;

export type IconItem = {
  name: string;
  dependencies?: string[];
  files: { path: string }[];
};

/** Libraries every icon must have an equivalent in. Lucide is the source, so it is not listed. */
const REQUIRED_LIBRARIES = ["tabler"];

const kebab = (name: string) =>
  [...name]
    .map((char, i) => (i && char !== char.toLowerCase() ? "-" : "") + char.toLowerCase())
    .join("");

/**
 * `shadcn-vue add` swaps Lucide icons for the user's `iconLibrary`. It only renames icons in its own
 * map, and only the import and the template tag. Anything else installs as broken code.
 */
export function iconProblems(file: string, source: string, map: IconMap): string[] {
  const problems: string[] = [];
  if (OTHER_ICON_PACKAGE.test(source)) problems.push("import icons from @lucide/vue only");

  const names = [...source.matchAll(LUCIDE_IMPORT)].flatMap((match) =>
    match[1]!
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean),
  );
  const rest = source.replace(LUCIDE_IMPORT, "");

  if (rest.includes("@lucide/vue")) problems.push("use `import { Name } from '@lucide/vue'`");
  if (names.length && !file.endsWith(".vue")) problems.push("import icons in .vue files only");

  for (const name of names) {
    if (WHITESPACE.test(name)) {
      problems.push(`"${name}": no aliases or type imports`);
      continue;
    }
    const entry = map[name] ?? map[name.endsWith("Icon") ? name.slice(0, -4) : name];
    for (const library of REQUIRED_LIBRARIES) {
      if (!entry?.[library]) problems.push(`${name} has no ${library} equivalent`);
    }
    const tags = [`<${name}`, `</${name}`];
    const withoutTags = rest.replace(TAG, (tag) => (tags.includes(tag) ? "" : tag));
    const hasKebabTag = rest.match(TAG)?.includes(`<${kebab(name)}`);
    if (withoutTags.match(WORD)?.includes(name) || hasKebabTag) {
      problems.push(`use ${name} only as a <${name}> tag`);
    }
  }
  return problems;
}

export function findIconProblems(
  items: IconItem[],
  readSource: (path: string) => string | undefined,
  map: IconMap,
): string[] {
  return items.flatMap((item) =>
    item.files.flatMap(({ path }) => {
      const source = readSource(path) ?? "";
      const problems = iconProblems(path, source, map);
      if (source.includes("@lucide/vue") && !item.dependencies?.includes("@lucide/vue")) {
        problems.push("add @lucide/vue to the item's dependencies");
      }
      return problems.map((problem) => `${item.name}: ${path}: ${problem}`);
    }),
  );
}
