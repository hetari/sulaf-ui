import { createContext } from "reka-ui";
import type { ComputedRef } from "vue";

import type { CodeBlockDiffRow, CodeBlockDiffStep } from "./types";

export interface CodeBlockDiffContext {
  steps: ComputedRef<CodeBlockDiffStep[]>;
  language: ComputedRef<string>;
  /** Counted from 1, and always inside `steps`. */
  step: ComputedRef<number>;
  rows: ComputedRef<CodeBlockDiffRow[]>;
  disableAnimation: ComputedRef<boolean>;
  goTo: (step: number) => void;
}

export const [injectCodeBlockDiff, provideCodeBlockDiff] =
  createContext<CodeBlockDiffContext>("CodeBlockDiff");
