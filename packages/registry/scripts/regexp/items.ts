import {
  anyOf,
  charIn,
  createRegExp,
  digit,
  exactly,
  letter,
  maybe,
  oneOrMore,
  wordChar,
} from "magic-regexp";

const word = oneOrMore(anyOf(letter.lowercase, digit));

/** A whole kebab-case name, such as `tags-input-plus`. */
export const KEBAB_NAME = createRegExp(
  exactly(word, exactly("-", word).times.any()).at.lineStart().at.lineEnd(),
);

/** A Tailwind class that names a physical side, such as `ml-2` or `text-left`. */
export const PHYSICAL_CLASS = createRegExp(
  anyOf(
    exactly(anyOf("ml", "mr", "pl", "pr"), "-", anyOf(digit, "[", "px", "auto")),
    exactly(anyOf("left", "right"), "-", anyOf(digit, "[", "px", "auto", "full")),
    exactly(
      anyOf("text-left", "text-right", "border-l", "border-r", "rounded-l", "rounded-r"),
    ).notBefore(wordChar),
    exactly("space-x-").notBefore("reverse"),
  ).notAfter(wordChar),
);

/** Files that hold behaviour only: `useX.ts` and `context.ts`. */
export const HEADLESS_FILE = createRegExp(
  exactly(anyOf(exactly("use", letter.uppercase, wordChar.times.any()), "context"), ".ts")
    .at.lineEnd()
    .after(anyOf("/", exactly("").at.lineStart())),
);

/** `cn(`, `cva(`, or a `class` attribute or binding. */
export const STYLING = createRegExp(
  anyOf(
    exactly(anyOf("cn", "cva"), "(").notAfter(wordChar),
    exactly(anyOf("class=", "className=", ":class")),
  ),
);

/** An import from the item's own index by `".."` (or `"../index"`), which demos must not use. */
export const RELATIVE_ITEM_IMPORT = createRegExp(
  exactly("from ", charIn("\"'"), "..", maybe("/index"), charIn("\"'")),
);
