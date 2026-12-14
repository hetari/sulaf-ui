<script setup lang="ts">
import { InputGroup } from "@sulaf/ui/components/ui/input-group";
import { cn } from "@sulaf/ui/lib/utils";
import { useCurrentElement, useMounted, useNavigatorLanguage } from "@vueuse/core";
import type { CountryCode } from "libphonenumber-js";
import { type HTMLAttributes, computed } from "vue";

import { providePhoneInputContext } from "./context";
import type { PhoneInputEmits, PhoneInputProps } from "./types";
import { buildCountryOptions } from "./utils";
import { getPhoneValidationState } from "./validation";
import { phoneInputVariants } from "./variants";

const props = withDefaults(defineProps<PhoneInputProps & { class?: HTMLAttributes["class"] }>(), {
  defaultCountry: "YE",
  variant: "default",
  placeholder: "Phone number",
  format: "national",
  name: "phone",
  disabled: false,
  required: false,
  autocomplete: "tel",
  autoDetectCountry: true,
});
const emits = defineEmits<PhoneInputEmits>();

const modelValue = defineModel<string>();
const countryModel = defineModel<CountryCode>("country");
// Give the parent's `v-model:country` its first value.
if (!countryModel.value) countryModel.value = props.defaultCountry;
const country = computed(() => countryModel.value ?? props.defaultCountry);

const rootRef = useCurrentElement<HTMLElement>();

// The server does not know the browser language, so use it only after mount.
const mounted = useMounted();
const { language } = useNavigatorLanguage();
const locale = computed(() => props.locale || (mounted.value && language.value) || "en");

const countries = computed(() => props.countries ?? buildCountryOptions(locale.value));

const dataAttributes = computed(() => {
  const state = getPhoneValidationState(modelValue.value ?? "", country.value);
  return {
    "data-country": country.value,
    "data-variant": props.variant,
    "data-format": props.format,
    "data-validation-state": state,
    "data-empty": state === "empty",
    "data-valid": state === "valid",
    "data-invalid": state !== "empty" && state !== "valid",
  };
});

providePhoneInputContext({
  props,
  rootRef,
  value: modelValue,
  country,
  countries,
  dataAttributes,
  onCountryChange: (code) => {
    countryModel.value = code;
    emits("countryChange", code);
  },
  onClear: () => {
    modelValue.value = undefined;
    emits("clear");
  },
});
</script>

<template>
  <InputGroup
    data-slot="phone-input"
    v-bind="dataAttributes"
    :data-disabled="props.disabled"
    :class="cn(phoneInputVariants({ variant: props.variant }), props.class)"
  >
    <slot />
  </InputGroup>
</template>
