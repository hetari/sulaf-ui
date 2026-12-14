import {
  anyOf,
  charNotIn,
  createRegExp,
  exactly,
  maybe,
  oneOrMore,
  whitespace,
} from "magic-regexp";

const ITEM_KIND = anyOf("ui", "blocks", "components", "hooks", "lib");

/** `@sulaf/registry/<base>/<kind>/<name>` with nothing after the item name. */
export const REGISTRY_PREFIX = createRegExp(
  exactly(
    "@sulaf/registry/",
    oneOrMore(charNotIn("/")).grouped(),
    "/",
    ITEM_KIND.grouped(),
    "/",
    oneOrMore(charNotIn("/")).grouped(),
  )
    .at.lineStart()
    .at.lineEnd(),
);

/**
 * A quoted module specifier.
 * Group 1 is the value inside double quotes; group 2 is the value inside single quotes.
 * At least one character, stopping at the first copy of the opening quote.
 * Newlines are included because the negated class matches them.
 */
const quotedSpecifier = anyOf(
  exactly('"', oneOrMore(charNotIn('"')).grouped(), '"'),
  exactly("'", oneOrMore(charNotIn("'")).grouped(), "'"),
);

/** `from "specifier"` / `from 'specifier'` in installer output. */
export const IMPORT_FROM_SPECIFIER = createRegExp(
  exactly("from", oneOrMore(whitespace), quotedSpecifier),
);

/** `import("specifier")` with optional space before the argument. */
export const DYNAMIC_IMPORT_SPECIFIER = createRegExp(
  exactly(
    "import",
    maybe(oneOrMore(whitespace)),
    "(",
    maybe(oneOrMore(whitespace)),
    quotedSpecifier,
  ),
);

const specifierFromMatch = (match: readonly (string | undefined)[] | null): string =>
  match?.[1] ?? match?.[2] ?? "";

/** Module specifier text from shadcn-vue installer output (`from` first, then dynamic `import()`). */
export const moduleSpecifierFromInstallerOutput = (code: string): string => {
  const from = code.match(IMPORT_FROM_SPECIFIER);
  if (from) return specifierFromMatch(from);
  return specifierFromMatch(code.match(DYNAMIC_IMPORT_SPECIFIER));
};
