import type { ResolvedSourcesConfig } from "./types";

export { appPathToPreviewGlobKey } from "./glob-keys";

/**
 * The path of a content name under a demo root. A root may hold one `*`, which the
 * first segment of the name fills: `foo/basic` under `items/*\/examples` is
 * `items/foo/examples/basic`. Null when the name has no segment to fill it with.
 */
function demoPath(root: string, name: string): string | null {
  if (!root.includes("*")) return `${root}/${name}`;
  const [item, ...rest] = name.split("/");
  return rest.length > 0 ? `${root.replace("*", item!)}/${rest.join("/")}` : null;
}

/**
 * Every app path a content name can mean, in priority order: demo roots
 * (`name.vue`, `name/index.vue`, `nameDemo.vue`), then UI roots. Preview and
 * source tab both resolve through this one list.
 */
export function demoCandidatePaths(name: string, config: ResolvedSourcesConfig): string[] {
  const candidates: string[] = [];
  for (const root of config.demoRoots) {
    const path = demoPath(root, name);
    if (path) candidates.push(`${path}.vue`, `${path}/index.vue`);
  }
  const nameL = name.toLowerCase();
  for (const root of config.uiRoots) {
    candidates.push(`${root}/${nameL}/${name}.vue`);
    candidates.push(`${root}/${name}.vue`);
  }
  for (const root of config.demoRoots) {
    const path = demoPath(root, name);
    if (path) candidates.push(`${path}Demo.vue`);
  }
  return candidates;
}
