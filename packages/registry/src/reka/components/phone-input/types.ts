import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { InputGroupButtonVariants } from "@sulaf/ui/components/ui/input-group";
import type { CountryCode } from "libphonenumber-js";
import type { PopoverContentProps, PopoverRootProps, PrimitiveProps } from "reka-ui";
import type { ComputedRef, HTMLAttributes, Ref } from "vue";

export type PhoneFieldCountryFlagProps = {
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
  };

export type PhoneInputFieldProps = {
  class?: HTMLAttributes["class"];
  /** Disables the field only. The root's `disabled` disables every part. */
  disabled?: boolean;
};

export type PhoneFormat = "international" | "national" | "e164";
export type PhoneInputVariant = "default" | "success" | "warning" | "danger";

export interface CountryOption {
  /**
   * Country code
   * @example
   * "US"
   */
  code: CountryCode;
  /**
   * Country name
   * @example
   * "United States"
   */
  label: string;
  /**
   * Country calling code
   * @example
   * "1"
   */
  callingCode: string;
}

export interface PhoneInputProps {
  /**
   * Phone number
   * @example
   * "1234567890"
   */
  modelValue?: string;
  /**
   * Country code
   * @example
   * "US"
   */
  country?: CountryCode;
  /**
   * Default country
   * @example
   * "US"
   */
  defaultCountry?: CountryCode;
  /**
   * List of countries to display in the dropdown
   * If not provided, all countries will be displayed
   * @example
   * [
   *  { code: "US", label: "United States", callingCode: "1" },
   *  { code: "CA", label: "Canada", callingCode: "1" },
   * ]
   */
  countries?: CountryOption[];
  /**
   * Disable the phone input
   * @example
   * true
   */
  disabled?: boolean;
  /**
   * Visual variant for the phone input.
   * @default default
   */
  variant?: PhoneInputVariant;
  /**
   * Placeholder for the phone input
   * @example
   * "Phone number"
   */
  placeholder?: string;
  /**
   * Format of the phone number
   * @example
   * "international"
   */
  format?: PhoneFormat;
  /**
   * Locale for the phone input.
   * Defaults to the browser language when not provided.
   * @example
   * "en"
   */
  locale?: string;
  /**
   * Name for the phone input
   * @example
   * "phone"
   */
  name?: string;
  /**
   * Required for the phone input
   * @example
   * true
   */
  required?: boolean;
  /**
   * Autocomplete for the phone input
   * @example
   * "tel"
   */
  autocomplete?: string;
  /**
   * Automatically switch the country when the entered number reveals a different country.
   * Enabled by default.
   * @example
   * true
   */
  autoDetectCountry?: boolean;
}

export type PhoneInputEmits = {
  "update:modelValue": [payload: string | undefined];
  "update:country": [payload: CountryCode];
  countryChange: [payload: CountryCode];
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
