<script setup lang="ts">
import type { CreditCardProps } from "@sulaf/registry/reka/components/credit-card";

const props = withDefaults(defineProps<Omit<CreditCardProps, "number" | "network">>(), {
  name: "Layla Hassan",
  expiry: "12/29",
  cvc: "123",
  variant: "brand",
  flipped: undefined,
  flippable: true,
});

// The first digits pick the network. The last number belongs to none of them.
const numbers = [
  "4242 4242 4242 4242",
  "5555 5555 5555 4444",
  "3782 822463 10005",
  "6011 1111 1111 1117",
  "1234 5678 9012 3456",
];
</script>

<template>
  <div class="grid w-full max-w-2xl justify-items-center gap-4 sm:grid-cols-2">
    <CreditCard v-for="number in numbers" :key="number" v-bind="props" :number="number">
      <template #issuer>Sulaf Bank</template>
    </CreditCard>
  </div>
</template>
