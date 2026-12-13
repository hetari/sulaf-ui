import type { Component } from "vue";

/**
 * Live demo SFCs: flat `foo.vue` or nested `component/example.vue`.
 * Registry Vue components are globally registered in the docs app.
 */
const demos = import.meta.glob<{ default: Component }>(["./*/**/*.vue", "./*.vue"]);

const demoSources = import.meta.glob<string>(["./*/**/*.vue", "./*.vue"], {
  query: "?raw",
  import: "default",
});

function demoModuleKey(name: string) {
  return `./${name}.vue`;
}

export function resolveDemoComponent(name: string) {
  return demos[demoModuleKey(name)];
}

/** Glob key for docs preview customize (`usePreviewControls` raw maps). */
export function resolveDemoPreviewPath(name: string): string | null {
  if (!resolveDemoComponent(name)) return null;
  return `../../../../packages/registry/src/examples/${name}.vue`;
}

export function resolveDemoSource(name: string) {
  return demoSources[demoModuleKey(name)];
}

export { itemSourceKeys } from "./item-paths";
