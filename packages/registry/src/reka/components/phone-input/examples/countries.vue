<script setup lang="ts">
import { buildCountryOptions } from "@sulaf/registry/reka/components/phone-input";
import { computed, ref } from "vue";

type DemoProps = {
  /** Language of the country names. */
  locale?: string;
  showCountryName?: boolean;
};

const props = withDefaults(defineProps<DemoProps>(), {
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
  <PhoneInput v-model="phone" default-country="SA" :countries="countries" class="w-full max-w-sm">
    <PhoneInputCountrySelect :show-country-name="props.showCountryName" />
    <PhoneInputField aria-label="Phone number" />
    <PhoneInputClear />
  </PhoneInput>
</template>
