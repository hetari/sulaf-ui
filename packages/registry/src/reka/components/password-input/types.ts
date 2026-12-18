import type { HTMLAttributes } from "vue";

export type PasswordInputProps = {
  /** The password. Use `v-model`. */
  modelValue?: string;
  /** The start value when you do not use `v-model`. */
  defaultValue?: string;
  /** Shows the password as text. Use `v-model:visible`. */
  visible?: boolean;
  /** Shows the password at start, when you do not use `v-model:visible`. */
  defaultVisible?: boolean;
  /**
   * Accessible name of the toggle button. Keep it the same in both states.
   * @default "Show password"
   */
  toggleLabel?: string;
  /**
   * What the browser and password managers fill in. Use `new-password` in sign-up forms.
   * @default "current-password"
   */
  autocomplete?: string;
  /** Id of the input, for a `<label for>`. One is made when you leave it out. */
  id?: string;
  /** Blocks the input and the toggle button. */
  disabled?: boolean;
  /** Classes of the wrapper around the input and the button. */
  class?: HTMLAttributes["class"];
};

export type PasswordInputEmits = {
  /** The password changed. */
  "update:modelValue": [value: string];
  /** The password was shown or hidden. */
  "update:visible": [visible: boolean];
};
