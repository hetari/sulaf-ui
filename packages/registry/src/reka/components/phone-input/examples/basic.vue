<script setup lang="ts">
import type {
  PhoneInputCountrySelectProps,
  PhoneInputProps,
} from "@sulaf/registry/reka/components/phone-input";
import { reactiveOmit, useCloned } from "@vueuse/core";

type DemoProps = PhoneInputProps &
  Pick<
    PhoneInputCountrySelectProps,
    "showCountryName" | "showFlag" | "side" | "align" | "sideOffset"
  >;

const props = withDefaults(defineProps<DemoProps>(), {
  autoDetectCountry: true,
  defaultCountry: "US",
  format: "national",
  placeholder: "Phone number",
  locale: "en",
  showFlag: true,
  side: "bottom",
  align: "start",
  sideOffset: 4,
});

const rootProps = reactiveOmit(props, "showCountryName", "showFlag", "side", "align", "sideOffset");
const { cloned: phone } = useCloned(() => props.modelValue ?? "");
const { cloned: country } = useCloned(() => props.country ?? props.defaultCountry);
</script>

<template>
  <PhoneInput v-bind="rootProps" v-model="phone" v-model:country="country" class="w-full max-w-sm">
    <PhoneInputCountrySelect
      :show-country-name="props.showCountryName"
      :show-flag="props.showFlag"
      :side="props.side"
      :align="props.align"
      :side-offset="props.sideOffset"
    />
    <PhoneInputField aria-label="Phone number" />
    <PhoneInputClear />
  </PhoneInput>
</template>
