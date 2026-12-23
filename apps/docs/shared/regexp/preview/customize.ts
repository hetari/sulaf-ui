import {
  anyOf,
  createRegExp,
  exactly,
  global,
  letter,
  linefeed,
  oneOrMore,
  wordBoundary,
  wordChar,
} from "magic-regexp";

/** An object key that needs no quotes. */
export const IDENTIFIER_RE = createRegExp(
  exactly(anyOf(letter, "_", "$"), anyOf(wordChar, "$").times.any())
    .at.lineStart()
    .at.lineEnd(),
);

/** A capital inside a camel case name. */
export const CAMEL_HUMP_RE = createRegExp(anyOf(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"), [global]);

export const PROPS_WORD_RE = createRegExp(
  exactly("props").after(wordBoundary).before(wordBoundary),
);

export const BLANK_LINES_RE = createRegExp(exactly(linefeed, linefeed, oneOrMore(linefeed)), [
  global,
]);

/** Every whole-word use of `name`. */
export function wordPattern(name: string) {
  return createRegExp(exactly(name).after(wordBoundary).before(wordBoundary), [global]);
}
