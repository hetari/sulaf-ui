import { appPathToPreviewGlobKey } from "./glob-keys";
import type { ResolvedSourcesConfig } from "./types";

function globKeyUnderAppRoot(globKey: string, appRoot: string): boolean {
  const prefix = appPathToPreviewGlobKey(appRoot);
  return globKey === prefix || globKey.startsWith(`${prefix}/`);
}

export function isDemoGlobKey(globKey: string, config: ResolvedSourcesConfig): boolean {
  return config.demoRoots.some((root) => globKeyUnderAppRoot(globKey, root));
}

export function isUiGlobKey(globKey: string, config: ResolvedSourcesConfig): boolean {
  return config.uiRoots.some((root) => globKeyUnderAppRoot(globKey, root));
}
