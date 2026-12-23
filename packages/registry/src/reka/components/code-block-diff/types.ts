import type { CodeBlockVariants } from "@sulaf/ui/components/ui/code-block";
import type { StepperRootEmits, StepperRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** One version of the code, and what to say about it. */
export interface CodeBlockDiffStep {
  /** The whole code at this step. */
  code: string;
  /** A short name of the change. The stepper shows it. */
  title?: string;
  /** One or two sentences about the change. The stepper shows it. */
  description?: string;
}

/** A line of one step: kept, new in this step, or gone in this step. */
export interface CodeBlockDiffRow {
  /** Stays the same for a line that lives through several steps. */
  id: number;
  /** How the line changed from the step before. */
  type: "default" | "added" | "removed";
  /** The place of the line in its code: the step before for `removed`, else this step. */
  index: number;
}

/** Props of `CodeBlockDiff`. */
export interface CodeBlockDiffProps {
  /** The versions of the code, oldest first. */
  steps: CodeBlockDiffStep[];
  /** The language of the code, as the Code Block highlighter names it, such as `ts`. */
  language?: string;
  /** The step on screen, counted from 1. Use with `v-model:step`. */
  step?: number;
  /** The step on screen at first, when `step` is not set. */
  defaultStep?: number;
  /** Turns off the motion of lines and text. */
  disableAnimation?: boolean;
  /** The look of the Code Block. */
  variant?: CodeBlockVariants["variant"];
  /** The size of the Code Block. */
  size?: "default" | "sm";
  /** Classes of the Code Block. */
  class?: HTMLAttributes["class"];
}

/** Events of `CodeBlockDiff`. */
export type CodeBlockDiffEmits = {
  /** The step changed. */
  "update:step": [step: number];
};

/** Props of `CodeBlockDiffContent`. */
export interface CodeBlockDiffContentProps {
  /** Wraps long lines. */
  wrap?: boolean;
  /** Numbers the lines. A removed line has a number too. */
  lineNumbers?: boolean;
  /** The number of the first line. */
  startLine?: number;
  /** Classes of the content. */
  class?: HTMLAttributes["class"];
}

/** Props of `CodeBlockDiffStepper`. Also takes the props of Reka `StepperRoot`. */
export interface CodeBlockDiffStepperProps extends Omit<
  StepperRootProps,
  "modelValue" | "defaultValue"
> {
  /** The accessible name of the previous button. */
  previousLabel?: string;
  /** The accessible name of the next button. */
  nextLabel?: string;
  /** Classes of the bar. */
  class?: HTMLAttributes["class"];
}

/** Events of `CodeBlockDiffStepper`. */
export type CodeBlockDiffStepperEmits = StepperRootEmits;
