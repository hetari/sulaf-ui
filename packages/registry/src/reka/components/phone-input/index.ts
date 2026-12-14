export { default as PhoneFieldCountryFlag } from "./PhoneFieldCountryFlag.vue";
export { default as PhoneInput } from "./PhoneInput.vue";
export { default as PhoneInputClear } from "./PhoneInputClear.vue";
export { default as PhoneInputCountrySelect } from "./PhoneInputCountrySelect.vue";
export { default as PhoneInputField } from "./PhoneInputField.vue";
export type {
  CountryOption,
  PhoneFieldCountryFlagProps,
  PhoneFormat,
  PhoneInputClearProps,
  PhoneInputCountrySelectProps,
  PhoneInputEmits,
  PhoneInputFieldProps,
  PhoneInputProps,
  PhoneInputVariant,
} from "./types";
export {
  buildCountryOptions,
  detectCountryFromPhoneInput,
  formatPhoneInputAsYouType,
  formatPhoneNumber,
  getFlagUnicode,
  parsePhone,
} from "./utils";
export * from "./validation";
export * from "./variants";
export type { CountryCode } from "libphonenumber-js";
