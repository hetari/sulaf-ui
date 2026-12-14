import {
  anyOf,
  charIn,
  charNotIn,
  createRegExp,
  exactly,
  global,
  maybe,
  oneOrMore,
} from "magic-regexp";

export const COMPONENT_IMPORT_REWRITE_RE = createRegExp(
  exactly("@/components/", maybe(exactly("ui/").grouped())),
  [global],
);

const KIND = anyOf("ui", "blocks", "components", "hooks", "lib").grouped();
/** A registry base folder, such as `reka` or `shared`. */
const BASE = oneOrMore(charNotIn("/\"'"));

/**
 * The start of a workspace specifier: `"@sulaf/ui/`, `"@sulaf/registry/<base>/<kind>/`, or a demo's
 * `"../../<kind>/` (its own base) or `"../../../<base>/<kind>/` (another base, such as `shared`).
 * Group 1 is the quote, 2 the prefix, 3 the kind of a registry item.
 */
export const SULAF_IMPORT_RE = createRegExp(
  charIn("\"'").grouped(),
  anyOf(
    exactly("@sulaf/ui/"),
    exactly(
      anyOf(exactly("@sulaf/registry/", BASE, "/"), exactly("../../", maybe("../", BASE, "/"))),
      KIND,
      "/",
    ),
  ).grouped(),
  [global],
);
