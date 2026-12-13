import { anyOf, charIn, createRegExp, exactly, global, maybe } from "magic-regexp";

export const COMPONENT_IMPORT_REWRITE_RE = createRegExp(
  exactly("@/components/", maybe(exactly("ui/").grouped())),
  [global],
);

const KIND = anyOf("ui", "blocks", "components", "hooks", "lib").grouped();

/**
 * The start of a workspace specifier: `"@sulaf/ui/`, `"@sulaf/registry/<kind>/`, or a demo's
 * `"../../<kind>/`. Group 1 is the quote, 2 the prefix, 3 the kind of a registry item.
 */
export const SULAF_IMPORT_RE = createRegExp(
  charIn("\"'").grouped(),
  anyOf(exactly("@sulaf/ui/"), exactly(anyOf("@sulaf/registry/", "../../"), KIND, "/")).grouped(),
  [global],
);
