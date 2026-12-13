import { createRegExp, exactly, linefeed, multiline } from "magic-regexp";

/** The `## Hard rules` heading line. */
export const HARD_RULES_HEADING_RE = createRegExp(
  exactly("## Hard rules").at.lineStart(),
  linefeed,
  [multiline],
);

/** The start of the next H2. */
export const H2_RE = createRegExp(exactly("## ").at.lineStart(), [multiline]);
