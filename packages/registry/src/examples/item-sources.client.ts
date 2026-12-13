/** Client-only raw loaders for registry sources (`?raw` must not enter the Nitro bundle). */

const itemSources = import.meta.glob<string>(
  [
    "../components/**/*.{vue,ts}",
    "../hooks/**/*.{vue,ts}",
    "../shared/**/*.{vue,ts}",
    "../lib/**/*.{vue,ts}",
    "!../**/item.ts",
  ],
  {
    query: "?raw",
    import: "default",
  },
);

export function resolveItemSource(name: string, language: string) {
  const nameL = name.toLowerCase();
  const candidates = [
    `../components/${name}.${language}`,
    `../hooks/${name}.${language}`,
    `../shared/${name}.${language}`,
    `../lib/${name}.${language}`,
    `../components/${nameL}/${name}.${language}`,
    `../hooks/${nameL}/${name}.${language}`,
    `../shared/${nameL}/${name}.${language}`,
    `../lib/${nameL}/${name}.${language}`,
  ];

  for (const key of candidates) {
    const loader = itemSources[key];
    if (loader) return loader;
  }

  return undefined;
}
