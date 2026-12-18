<script setup lang="ts">
import {
  type CountryCode,
  getPhoneValidationState,
} from "@sulaf/registry/reka/components/phone-input";
import { computed, ref } from "vue";

type DemoProps = {
  disableAnimation?: boolean;
  autoDetectCountry?: boolean;
  placeholder?: string;
  /** Variant of a number that is not valid yet. */
  invalidVariant?: "warning" | "danger";
};

const props = withDefaults(defineProps<DemoProps>(), {
  autoDetectCountry: true,
  placeholder: "Enter a phone number",
  invalidVariant: "danger",
});

const phone = ref("");
const country = ref<CountryCode>("US");

const state = computed(() => getPhoneValidationState(phone.value ?? "", country.value));
const variant = computed(() => {
  if (state.value === "empty") return "default";
  return state.value === "valid" ? "success" : props.invalidVariant;
});
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <PhoneInput
      v-model="phone"
      v-model:country="country"
      :variant="variant"
      :auto-detect-country="props.autoDetectCountry"
      :disable-animation="props.disableAnimation"
      :placeholder="props.placeholder"
    >
      <PhoneInputCountrySelect />
      <PhoneInputField aria-label="Phone number" />
      <PhoneInputClear />
    </PhoneInput>
    <p class="text-sm text-muted-foreground">
      Current state: <span class="font-medium text-foreground">{{ state }}</span>
    </p>
  </div>
</template>
