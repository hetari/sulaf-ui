<script setup lang="ts">
import type { CreditCardProps } from "@sulaf/registry/reka/components/credit-card";

const props = withDefaults(defineProps<CreditCardProps>(), {
  number: "4242 4242 4242 4242",
  name: "Brhoom",
  expiry: "12/29",
  cvc: "123",
  variant: "brand",
  flipped: undefined,
  flippable: true,
});
</script>

<template>
  <CreditCard v-bind="props">
    <template #issuer>Sulaf Bank</template>
  </CreditCard>
</template>
