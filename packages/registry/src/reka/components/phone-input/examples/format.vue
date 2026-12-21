<script setup lang="ts">
import type { PhoneInputProps } from "@sulaf/registry/reka/components/phone-input";
import { useCloned } from "@vueuse/core";

const props = withDefaults(defineProps<PhoneInputProps>(), {
  autoDetectCountry: true,
  modelValue: "+1 415 555 2671",
  defaultCountry: "US",
  format: "international",
});

const { cloned: phone } = useCloned(() => props.modelValue);
const { cloned: format } = useCloned(() => props.format);
const formats = ["international", "national", "e164"] as const;
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <PhoneInput v-bind="props" v-model="phone" :format="format">
      <PhoneInputCountrySelect />
      <PhoneInputField aria-label="Phone number" />
      <PhoneInputClear />
    </PhoneInput>
    <div class="flex gap-2">
      <Button
        v-for="option in formats"
        :key="option"
        size="sm"
        :variant="format === option ? 'default' : 'outline'"
        :aria-pressed="format === option"
        @click="format = option"
      >
        {{ option }}
      </Button>
    </div>
  </div>
</template>
