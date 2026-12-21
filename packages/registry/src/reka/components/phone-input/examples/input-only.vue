<script setup lang="ts">
import type { PhoneInputProps } from "@sulaf/registry/reka/components/phone-input";
import { useCloned } from "@vueuse/core";

const props = withDefaults(defineProps<PhoneInputProps>(), {
  defaultCountry: "US",
  format: "national",
  placeholder: "Phone number",
  autoDetectCountry: true,
});

const { cloned: phone } = useCloned(() => props.modelValue ?? "");
const { cloned: country } = useCloned(() => props.country ?? props.defaultCountry);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <PhoneInput v-bind="props" v-model="phone" v-model:country="country">
      <PhoneInputField aria-label="Phone number" />
      <PhoneInputClear />
    </PhoneInput>
    <p class="text-sm text-muted-foreground">Country: {{ country }}</p>
  </div>
</template>
