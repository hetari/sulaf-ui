import type { HTMLAttributes } from "vue";

export interface TransformOptions {
  currency?: string;
  locale?: string;
}

export interface ValidateOptions {
  min?: number;
  max?: number;
}

export interface MaskPattern {
  /** `#` is one character of the value. Every other character is part of the mask. */
  pattern: string;
  /** Turns the text of the input into the unmasked value. */
  transform?: (value: string, opts?: TransformOptions) => string;
  /** Checks the unmasked value. */
  validate?: (value: string, opts?: ValidateOptions) => boolean;
}

export type MaskPatternKey =
  | "phone"
  | "ssn"
  | "date"
  | "time"
  | "creditCard"
  | "creditCardExpiry"
  | "creditCardCvc"
  | "zipCode"
  | "zipCodeExtended"
  | "canadianPostalCode"
  | "currency"
  | "percentage"
  | "licensePlate"
  | "ipv4"
  | "macAddress"
  | "isbn"
  | "ein"
  | "iban";

export type ValidationMode = "onChange" | "onBlur" | "onSubmit" | "onTouched" | "all";

export interface MaskInputProps {
  /** The masked text. Use `v-model`. */
  modelValue?: string;
  /** The start value when you do not use `v-model`. */
  defaultValue?: string;
  /** A preset name, or your own pattern. */
  mask?: MaskPatternKey | MaskPattern;
  /** Hint such as `(___) ___-____`. Shown while the input has focus. */
  maskPlaceholder?: string;
  /**
   * Currency code for the `currency` preset.
   * @default "USD"
   */
  currency?: string;
  /**
   * Number format for the `currency` preset.
   * @default "en-US"
   */
  locale?: string;
  /**
   * When the `validate` event fires.
   * @default "onChange"
   */
  validationMode?: ValidationMode;
  /** Marks the input as invalid. */
  invalid?: boolean;
  /** Turns the mask off. The input works like a plain `Input`. */
  withoutMask?: boolean;
  /** Placeholder when the input has no focus. */
  placeholder?: string;
  /** Keyboard type. Each preset sets a default. */
  inputmode?: HTMLAttributes["inputmode"];
  /** Lowest value for the `percentage` preset. */
  min?: number | string;
  /** Highest value for the `percentage` preset. */
  max?: number | string;
  /** Longest text. A pattern with `#` sets it from the pattern. */
  maxlength?: number;
  /** Blocks editing. */
  disabled?: boolean;
  /** Shows the value and blocks editing. */
  readonly?: boolean;
  /** Marks the input as required in a form. */
  required?: boolean;
  class?: HTMLAttributes["class"];
}

export type MaskInputEmits = {
  /** The text changed. */
  "update:modelValue": [masked: string];
  /** The text changed. `unmasked` has no mask characters. */
  valueChange: [masked: string, unmasked: string];
  /** The value was checked. The `validationMode` prop picks when. */
  validate: [isValid: boolean, unmasked: string];
};
