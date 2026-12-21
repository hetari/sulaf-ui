<script setup lang="ts">
import type { CreditCardProps } from "@sulaf/registry/reka/components/credit-card";

const props = withDefaults(defineProps<CreditCardProps>(), {
  number: "5555 5555 5555 4444",
  name: "Sami Karim",
  expiry: "12/29",
  cvc: "123",
  flipped: undefined,
  flippable: true,
  disableAnimation: true,
});
</script>

<template>
  <CreditCard v-bind="props" />
</template>
