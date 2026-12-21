<script setup lang="ts">
import { WalletIcon } from "@lucide/vue";
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";

const props = withDefaults(defineProps<CardGroupProps>(), {
  variant: "stack",
  gap: 44,
  expandedGap: 64,
  expandOnHover: true,
  selectable: true,
});

const accounts = [
  {
    name: "Travel",
    balance: "$1,240.00",
    note: "Lisbon trip in May",
    tone: "chart-2",
  },
  {
    name: "Savings",
    balance: "$8,915.50",
    note: "$300 added this month",
    tone: "chart-4",
  },
  {
    name: "Everyday",
    balance: "$642.18",
    note: "Rent leaves on the 1st",
    tone: "chart-1",
  },
] as const;
</script>

<template>
  <CardGroup v-bind="props">
    <CardGroupCard v-for="account in accounts" :key="account.name" :tone="account.tone" class="p-3">
      <div class="flex items-center gap-2 text-sm">
        <WalletIcon class="size-4 text-muted-foreground" />
        <span class="min-w-0 flex-1 truncate font-medium">{{ account.name }}</span>
        <span class="tabular-nums">{{ account.balance }}</span>
      </div>
      <p class="text-xs text-muted-foreground">{{ account.note }}</p>
    </CardGroupCard>
  </CardGroup>
</template>
