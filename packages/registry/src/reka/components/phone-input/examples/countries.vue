<script setup lang="ts">
import { buildCountryOptions } from "@sulaf/registry/reka/components/phone-input";
import { computed, ref } from "vue";

type DemoProps = {
  disableAnimation?: boolean;
  autoDetectCountry?: boolean;
  /** Language of the country names. */
  locale?: string;
  showCountryName?: boolean;
};

const props = withDefaults(defineProps<DemoProps>(), {
  autoDetectCountry: true,
  locale: "en",
  showCountryName: true,
});

const allowed = ["SA", "YE", "AE", "EG"];
const countries = computed(() =>
  buildCountryOptions(props.locale).filter((option) => allowed.includes(option.code)),
);
const phone = ref("");
</script>

<template>
  <PhoneInput
    v-model="phone"
    default-country="SA"
    :countries="countries"
    :auto-detect-country="props.autoDetectCountry"
    :disable-animation="props.disableAnimation"
    class="w-full max-w-sm"
  >
    <PhoneInputCountrySelect :show-country-name="props.showCountryName" />
    <PhoneInputField aria-label="Phone number" />
    <PhoneInputClear />
  </PhoneInput>
</template>
