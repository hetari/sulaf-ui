import type { HTMLAttributes, MaybeRefOrGetter } from "vue";

export interface CodeEditorProps {
  /** The code. Use with `v-model`. */
  modelValue?: string;
  /** Language to color, such as `vue`, `ts` or `css`. An unlisted language stays plain. */
  language?: string;
  /** Name shown above the code, such as a file name. */
  title?: string;
  /** Name of the text field for screen readers. Defaults to `title`, then "Code editor". */
  label?: string;
  /** The code can be selected and copied, but not changed. */
  readonly?: boolean;
  /** Shows a copy button above the code. */
  copyable?: boolean;
  /** Spaces that Tab adds. @preview min=2 max=8 */
  tabSize?: number;
  class?: HTMLAttributes["class"];
}

export type CodeEditorEmits = {
  /** The code changed. */
  "update:modelValue": [value: string];
};

/** Options of `useCodeEditorKeys`. */
export interface UseCodeEditorKeysOptions {
  /** Spaces that Tab adds. */
  tabSize: MaybeRefOrGetter<number>;
  /** Leaves Tab and Enter alone. */
  readonly: MaybeRefOrGetter<boolean>;
}
