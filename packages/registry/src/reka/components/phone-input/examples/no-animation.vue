<script setup lang="ts">
import type { PhoneInputProps } from "@sulaf/registry/reka/components/phone-input";
import { useCloned } from "@vueuse/core";

const props = withDefaults(defineProps<PhoneInputProps>(), {
  autoDetectCountry: true,
  defaultCountry: "US",
  disableAnimation: true,
  format: "national",
  placeholder: "Phone number",
  locale: "en",
});

const { cloned: phone } = useCloned(() => props.modelValue ?? "");
const { cloned: country } = useCloned(() => props.country ?? props.defaultCountry);
</script>

<template>
  <PhoneInput v-bind="props" v-model="phone" v-model:country="country" class="w-full max-w-sm">
    <PhoneInputCountrySelect />
    <PhoneInputField aria-label="Phone number" />
    <PhoneInputClear />
  </PhoneInput>
</template>
