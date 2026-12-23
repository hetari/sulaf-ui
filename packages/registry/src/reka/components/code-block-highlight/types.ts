import type { HTMLAttributes } from "vue";

/** Props of `CodeBlockHighlight`. */
export interface CodeBlockHighlightProps {
  /** The code to show. */
  code: string;
  /** The language of the code, as the Code Block highlighter names it, such as `ts`. */
  language?: string;
  /** The lines to mark, counted from 1: `3`, `[2, 5]` or a string such as `"2,4-6"`. */
  lines?: number | number[] | string;
  /** Turns off the fade between two sets of marked lines. */
  disableAnimation?: boolean;
  /** Classes of each line. */
  class?: HTMLAttributes["class"];
}
