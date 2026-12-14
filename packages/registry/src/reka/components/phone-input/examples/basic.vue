<script setup lang="ts">
import type { CountryCode } from "@sulaf/registry/reka/components/phone-input";
import { useCloned } from "@vueuse/core";
import { ref } from "vue";

type DemoProps = {
  /** Starting country. */
  defaultCountry?: "US" | "GB" | "SA" | "YE" | "EG" | "IN";
  format?: "international" | "national" | "e164";
  variant?: "default" | "success" | "warning" | "danger";
  placeholder?: string;
  /** Language of the country names. */
  locale?: string;
  disabled?: boolean;
  required?: boolean;
  autoDetectCountry?: boolean;
  showCountryName?: boolean;
  /** Side of the country list. */
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** @preview min=0 max=24 step=1 */
  sideOffset?: number;
};

const props = withDefaults(defineProps<DemoProps>(), {
  defaultCountry: "US",
  format: "national",
  variant: "default",
  placeholder: "Phone number",
  locale: "en",
  disabled: false,
  required: false,
  autoDetectCountry: true,
  showCountryName: false,
  side: "bottom",
  align: "start",
  sideOffset: 4,
});

const phone = ref("");
const { cloned: country } = useCloned<CountryCode>(() => props.defaultCountry);
</script>

<template>
  <PhoneInput
    v-model="phone"
    v-model:country="country"
    :format="props.format"
    :variant="props.variant"
    :placeholder="props.placeholder"
    :locale="props.locale"
    :disabled="props.disabled"
    :required="props.required"
    :auto-detect-country="props.autoDetectCountry"
    class="w-full max-w-sm"
  >
    <PhoneInputCountrySelect
      :show-country-name="props.showCountryName"
      :side="props.side"
      :align="props.align"
      :side-offset="props.sideOffset"
    />
    <PhoneInputField aria-label="Phone number" />
    <PhoneInputClear />
  </PhoneInput>
</template>
