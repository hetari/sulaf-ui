import { COMPONENT_IMPORT_REWRITE_RE, SULAF_IMPORT_RE } from "~~/shared/regexp/rewrite";

import { DEFAULT_DISPLAY_COMPONENTS, DEFAULT_DISPLAY_UI } from "~/lib/sources/defaults";
import type { ResolvedSourcesConfig } from "~/lib/sources/types";

export type FixImportDisplay = ResolvedSourcesConfig["display"];

const DEFAULT_DISPLAY: FixImportDisplay = {
  ui: DEFAULT_DISPLAY_UI,
  components: DEFAULT_DISPLAY_COMPONENTS,
};

const INSTALLED_KIND_PATH: Record<string, string> = {
  ui: "@/components/ui/",
  blocks: "@/components/",
  components: "@/components/",
  hooks: "@/composables/",
  lib: "@/lib/",
};

function displayPrefix(value: string): string {
  if (!value) return value;
  return value.endsWith("/") ? value : `${value}/`;
}

/**
 * Sulaf's workspace specifiers, as the user sees them after `shadcn-vue add`: their own aliases.
 */
function installedImports(content: string): string {
  return content.replace(SULAF_IMPORT_RE, (_, quote: string, scope: string, kind?: string) => {
    if (scope === "@sulaf/ui/") return `${quote}@/`;
    return `${quote}${INSTALLED_KIND_PATH[kind!]}`;
  });
}

export function fixImport(content: string, display: FixImportDisplay = DEFAULT_DISPLAY): string {
  return installedImports(content).replace(
    COMPONENT_IMPORT_REWRITE_RE,
    (match, uiSegment: string | undefined) => {
      const isUiImport = uiSegment === "ui/" || match.endsWith("ui/");
      if (isUiImport) {
        if (!display.ui) return match;
        return displayPrefix(display.ui);
      }
      if (!display.components) return match;
      return displayPrefix(display.components);
    },
  );
}
