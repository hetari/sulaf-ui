import type { Component } from "vue";

/** Live demo SFCs shipped with the registry (`*-demo.vue`). */
const demos = import.meta.glob<{ default: Component }>("./*.vue");

/** Raw demo source for the preview code tab. */
const demoSources = import.meta.glob<string>("./*.vue", {
  query: "?raw",
  import: "default",
});

/** Raw registry item sources (installed components + shared helpers). */
export const itemSources = import.meta.glob<string>(
  ["../components/**/*.{vue,ts}", "../shared/**/*.{vue,ts}", "../lib/**/*.{vue,ts}"],
  {
    query: "?raw",
    import: "default",
  },
);

function demoModuleKey(name: string) {
  return `./${name}.vue`;
}

export function resolveDemoComponent(name: string) {
  return demos[demoModuleKey(name)];
}

export function resolveDemoSource(name: string) {
  return demoSources[demoModuleKey(name)];
}

export function resolveItemSource(name: string, language: string) {
  const nameL = name.toLowerCase();
  const candidates = [
    `../components/${name}.${language}`,
    `../shared/${name}.${language}`,
    `../lib/${name}.${language}`,
    `../components/${nameL}/${name}.${language}`,
    `../shared/${nameL}/${name}.${language}`,
    `../lib/${nameL}/${name}.${language}`,
  ];

  for (const key of candidates) {
    const loader = itemSources[key];
    if (loader) return loader;
  }

  return undefined;
}
