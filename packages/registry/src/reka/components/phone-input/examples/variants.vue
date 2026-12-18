<script setup lang="ts">
import { reactive } from "vue";

type DemoProps = {
  disableAnimation?: boolean;
  autoDetectCountry?: boolean;
  placeholder?: string;
  disabled?: boolean;
};

const props = withDefaults(defineProps<DemoProps>(), {
  autoDetectCountry: true,
  placeholder: "Phone number",
  disabled: false,
});

const variants = ["default", "success", "warning", "danger"] as const;
const phones = reactive({
  default: "(415) 555-2671",
  success: "(415) 555-2671",
  warning: "(415) 555-2671",
  danger: "(415) 555-2671",
});
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <PhoneInput
      v-for="variant in variants"
      :key="variant"
      v-model="phones[variant]"
      default-country="US"
      :auto-detect-country="props.autoDetectCountry"
      :disable-animation="props.disableAnimation"
      :variant="variant"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
    >
      <PhoneInputCountrySelect />
      <PhoneInputField :aria-label="`Phone number, ${variant}`" />
      <PhoneInputClear />
    </PhoneInput>
  </div>
</template>
