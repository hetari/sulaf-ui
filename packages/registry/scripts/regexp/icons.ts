import {
  anyOf,
  charNotIn,
  createRegExp,
  exactly,
  global,
  maybe,
  oneOrMore,
  whitespace,
  wordChar,
} from "magic-regexp";

const space = maybe(oneOrMore(whitespace));

/** `import { A, B } from "@lucide/vue";`. Group 1 is the list of names. */
export const LUCIDE_IMPORT = createRegExp(
  exactly(
    "import",
    space,
    "{",
    oneOrMore(charNotIn("}")).grouped(),
    "}",
    space,
    "from",
    space,
    anyOf('"@lucide/vue"', "'@lucide/vue'"),
    maybe(";"),
  ),
  [global],
);

/** A quoted icon package other than `@lucide/vue`. */
export const OTHER_ICON_PACKAGE = createRegExp(
  exactly(
    anyOf('"', "'"),
    anyOf(
      "@tabler/icons-vue",
      "@hugeicons/",
      "@phosphor-icons/vue",
      "@remixicon/vue",
      "lucide-vue-next",
    ),
  ),
);

/** An opening or closing tag. The match has no closing `>`. */
export const TAG = createRegExp(exactly("<", maybe("/"), oneOrMore(charNotIn(" \t\r\n/>"))), [
  global,
]);

export const WORD = createRegExp(oneOrMore(wordChar), [global]);

export const WHITESPACE = createRegExp(whitespace);
