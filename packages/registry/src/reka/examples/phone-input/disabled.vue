<script setup lang="ts">
type DemoProps = {
  disabled?: boolean;
};

const props = withDefaults(defineProps<DemoProps>(), {
  disabled: true,
});
</script>

<template>
  <PhoneInput
    model-value="(415) 555-2671"
    default-country="US"
    :disabled="props.disabled"
    class="w-full max-w-sm"
  >
    <PhoneInputCountrySelect />
    <PhoneInputField aria-label="Phone number" />
    <PhoneInputClear />
  </PhoneInput>
</template>
