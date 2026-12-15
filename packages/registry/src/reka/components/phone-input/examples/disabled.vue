<script setup lang="ts">
import type { PhoneInputProps } from "@sulaf/registry/reka/components/phone-input";

const props = withDefaults(defineProps<PhoneInputProps>(), {
  autoDetectCountry: true,
  modelValue: "(415) 555-2671",
  defaultCountry: "US",
  disabled: true,
});
</script>

<template>
  <PhoneInput v-bind="props" class="w-full max-w-sm">
    <PhoneInputCountrySelect />
    <PhoneInputField aria-label="Phone number" />
    <PhoneInputClear />
  </PhoneInput>
</template>
