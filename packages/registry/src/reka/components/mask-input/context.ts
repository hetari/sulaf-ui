import type { ComputedRef, Ref, ShallowRef } from "vue";

import type { MaskPattern, MaskPatternKey, TransformOptions } from "./types";

/** State that `useMaskInput` shares with `useMaskKeyboard`. */
export interface MaskContext {
  mask: ComputedRef<MaskPatternKey | MaskPattern | undefined>;
  maskPattern: ComputedRef<MaskPattern | undefined>;
  transformOpts: ComputedRef<TransformOptions>;
  /** The masked text. */
  value: Ref<string>;
  /** How many characters a pattern takes. Not set for currency and percentage. */
  tokenCount: ComputedRef<number | undefined>;
  /** The unmasked value that a typed `/` at the end belongs to. */
  trailingSlash: ShallowRef<string | null>;
  composing: ShallowRef<boolean>;
  /** Turns the text of the input into the unmasked value. */
  unmask: (text: string) => string;
  /** Puts the unmasked value into the pattern. */
  format: (unmasked: string) => string;
  /** The mask is off, or there is no mask. */
  isPlain: () => boolean;
  /** The input is disabled or read only. */
  isLocked: () => boolean;
  /** Saves the new text, runs the validation and tells the parent. */
  commit: (masked: string, unmasked: string) => void;
}
