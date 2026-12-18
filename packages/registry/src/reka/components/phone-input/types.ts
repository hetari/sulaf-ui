import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { InputGroupButtonVariants } from "@sulaf/ui/components/ui/input-group";
import type { CountryCode } from "libphonenumber-js";
import type { PopoverContentProps, PopoverRootProps, PrimitiveProps } from "reka-ui";
import type { ComputedRef, HTMLAttributes, Ref } from "vue";

export type PhoneFieldCountryFlagProps = {
  /** Country of the flag. */
  countryCode: CountryCode;
  /** Name of the flag for screen readers. Without it, the flag is decoration. */
  alt?: string;
  class?: HTMLAttributes["class"];
};

export interface PhoneInputClearProps extends PrimitiveProps {
  variant?: ButtonVariants["variant"];
  size?: InputGroupButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export type PhoneInputCountrySelectProps = PopoverRootProps &
  // With `sticky`, `vue-tsc` in a Nuxt app types all the props as `never`.
  Omit<PopoverContentProps, "sticky"> & {
    class?: HTMLAttributes["class"];
    /**
     * Display the country name on the button and in the list.
     * @default false
     */
    showCountryName?: boolean;
    /**
     * Display the flag on the button and in the list.
     * @default true
     */
    showFlag?: boolean;
  };

export type PhoneInputFieldProps = {
  class?: HTMLAttributes["class"];
  /** Disables the field only. The root's `disabled` disables every part. */
  disabled?: boolean;
};

export type PhoneFormat = "international" | "national" | "e164";
export type PhoneInputVariant = "default" | "success" | "warning" | "danger";

export interface CountryOption {
  /** @example "US" */
  code: CountryCode;
  /** @example "United States" */
  label: string;
  /** @example "1" */
  callingCode: string;
}

export interface PhoneInputProps {
  /** The text in the field. */
  modelValue?: string;
  /** The selected country. */
  country?: CountryCode;
  /** The country to start with when `country` is empty. */
  defaultCountry?: CountryCode;
  /** Countries in the list. All countries when empty. */
  countries?: CountryOption[];
  /** Turns off every part. */
  disabled?: boolean;
  /** Colors of the field. */
  variant?: PhoneInputVariant;
  /** Placeholder of the field. */
  placeholder?: string;
  /** How the field writes the number when it loses focus. */
  format?: PhoneFormat;
  /** Language of the country names. Defaults to the browser language. */
  locale?: string;
  /** Name of the input, for forms. */
  name?: string;
  /** Marks the input as required. */
  required?: boolean;
  /** Autocomplete hint of the input. */
  autocomplete?: string;
  /** Select the country of a number that starts with `+` or `00`. */
  autoDetectCountry?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
}

export type PhoneInputEmits = {
  /** The number changed. */
  "update:modelValue": [payload: string | undefined];
  /** The country changed. */
  "update:country": [payload: CountryCode];
  /** The user or a typed number picked a country. */
  countryChange: [payload: CountryCode];
  /** The user cleared the field. */
  clear: [];
};

export type PhoneInputContext = {
  /** The root's props, with their defaults. */
  props: Readonly<
    Required<
      Pick<
        PhoneInputProps,
        | "variant"
        | "disabled"
        | "placeholder"
        | "format"
        | "name"
        | "required"
        | "autocomplete"
        | "autoDetectCountry"
        | "disableAnimation"
      >
    >
  >;
  rootRef: Ref<HTMLElement | null | undefined>;
  value: Ref<string | undefined>;
  country: Ref<CountryCode>;
  countries: ComputedRef<CountryOption[]>;
  /** `data-*` state shared by the root and the field. */
  dataAttributes: ComputedRef<Record<`data-${string}`, string | boolean>>;
  onCountryChange: (code: CountryCode) => void;
  onClear: () => void;
};
