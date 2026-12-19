<script setup lang="ts">
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";

const props = withDefaults(defineProps<CardGroupProps>(), {
  selectable: true,
  variant: "stack",
  gap: 40,
  expandedGap: 56,
  expandOnHover: true,
});

const cards = [
  { number: "3782 822463 10005", name: "Noor Ali" },
  { number: "5555 5555 5555 4444", name: "Sami Karim" },
  { number: "4242 4242 4242 4242", name: "Brhoom" },
] as const;
</script>

<template>
  <CardGroup v-bind="props" class="py-28">
    <CreditCard v-for="card in cards" :key="card.number" v-bind="card" expiry="12/29" masked>
      <template #issuer>Sulaf Bank</template>
    </CreditCard>
  </CardGroup>
</template>
