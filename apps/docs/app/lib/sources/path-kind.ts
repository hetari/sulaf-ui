import { appPathToPreviewGlobKey } from "./glob-keys";
import type { ResolvedSourcesConfig } from "./types";

function globKeyUnderAppRoot(globKey: string, appRoot: string): boolean {
  const parts = globKey.split("/");
  // A `*` segment of a root stands for any one folder.
  return appPathToPreviewGlobKey(appRoot)
    .split("/")
    .every((segment, i) => (segment === "*" ? i < parts.length : segment === parts[i]));
}

export function isDemoGlobKey(globKey: string, config: ResolvedSourcesConfig): boolean {
  return config.demoRoots.some((root) => globKeyUnderAppRoot(globKey, root));
}

export function isUiGlobKey(globKey: string, config: ResolvedSourcesConfig): boolean {
  return config.uiRoots.some((root) => globKeyUnderAppRoot(globKey, root));
}
