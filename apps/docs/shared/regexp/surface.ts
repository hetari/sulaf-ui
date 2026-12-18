import {
  anyOf,
  charNotIn,
  createRegExp,
  digit,
  exactly,
  global,
  letter,
  maybe,
  multiline,
  not,
  oneOrMore,
} from "magic-regexp";

export const PROSE_PRE_TITLE_RE = createRegExp(
  exactly('title="', oneOrMore(charNotIn('"')).grouped(), '"'),
);

export const MD_EXT_RE = createRegExp(exactly(".md").at.lineEnd());

export const LANGUAGE_PREFIX_RE = createRegExp(exactly("language-").at.lineStart());

export const LUCIDE_PREFIX_RE = createRegExp(exactly("lucide:").at.lineStart());

export const ICON_PREFIX_RE = createRegExp(exactly("icon-").at.lineStart());

export const FILE_EXT_RE = createRegExp(exactly(".", anyOf("vue", "ts")).at.lineEnd());

export const LUCIDE_PASCAL_SEGMENT_RE = createRegExp(
  exactly(anyOf(digit, letter.lowercase).grouped(), letter.uppercase),
  [global],
);

/** The opening line of an `::install-tabs` block, maybe `compact`. Groups: the line, the item name. */
export const INSTALL_TABS_RE = createRegExp(
  exactly(
    "::install-tabs{",
    maybe("compact "),
    'item="',
    oneOrMore(charNotIn('"')).grouped(),
    '"}',
  ).grouped(),
  [global],
);

/** `item: <name>` in a page's front matter. Group: the name. */
export const FRONTMATTER_ITEM_RE = createRegExp(
  exactly("item: ").at.lineStart(),
  oneOrMore(not.whitespace).grouped(),
  [multiline],
);

/** The order prefix of a content file or folder name, such as `01.` in `01.inputs`. Group: the number. */
export const ORDER_PREFIX_RE = createRegExp(
  exactly(oneOrMore(digit).grouped(), ".").at.lineStart(),
);

/** A Markdown link to a docs page, `](/docs/...)`. Group: the path, without a `#hash`. */
export const DOCS_LINK_RE = createRegExp(
  exactly("](", exactly("/docs", maybe(oneOrMore(charNotIn(")# \n")))).grouped()),
  [global],
);

/** `soon: true` in a page's front matter. */
export const SOON_RE = createRegExp(exactly("soon: true").at.lineStart(), [multiline]);

/**
 * `::api-reference{item="..."}` or `::package-exports{item="..."}` with its closing line. The config
 * replaces it with generated Markdown. Groups: the block name, the item id.
 */
export const REFERENCE_RE = createRegExp(
  exactly(
    "::",
    anyOf("api-reference", "package-exports").grouped(),
    '{item="',
    oneOrMore(charNotIn('"')).grouped(),
    '"}\n::',
  ),
  [global],
);

/** A word, such as a prop name. */
export const NAME_RE = createRegExp(oneOrMore(anyOf(letter, digit, "_", "$")), [global]);

/** The row under a Markdown table header, such as `| :--- | --- |`. */
export const TABLE_RULE_RE = createRegExp(
  exactly("|", oneOrMore(anyOf("|", ":", "-", " ")))
    .at.lineStart()
    .at.lineEnd(),
);
