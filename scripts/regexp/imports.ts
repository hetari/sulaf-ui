import {
  anyOf,
  charNotIn,
  createRegExp,
  exactly,
  global,
  oneOrMore,
  whitespace,
} from "magic-regexp";

/** The specifier of `from "x"`, `import "x"` and `import("x")`, in the group `specifier`. */
export const IMPORT_SPECIFIER = createRegExp(
  exactly(anyOf("from", "import"), whitespace.times.any(), exactly("(").optionally())
    .and(whitespace.times.any(), anyOf('"', "'"))
    .and(oneOrMore(charNotIn("\"'\n")).groupedAs("specifier"), anyOf('"', "'")),
  [global],
);
