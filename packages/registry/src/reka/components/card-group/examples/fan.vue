<script setup lang="ts">
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";
import { Separator } from "@sulaf/ui/components/ui/separator";

const props = withDefaults(defineProps<CardGroupProps>(), {
  variant: "fan",
  gap: 32,
  expandOnHover: true,
  selectable: true,
});

const plans = [
  {
    name: "Free",
    price: "$0",
    seats: "1 seat",
    storage: "1 GB",
    tone: "chart-3",
  },
  {
    name: "Solo",
    price: "$8",
    seats: "1 seat",
    storage: "20 GB",
    tone: "chart-2",
  },
  {
    name: "Team",
    price: "$24",
    seats: "10 seats",
    storage: "200 GB",
    tone: "chart-1",
  },
  {
    name: "Scale",
    price: "$60",
    seats: "50 seats",
    storage: "1 TB",
    tone: "chart-4",
  },
] as const;
</script>

<template>
  <CardGroup v-bind="props" class="grid-cols-[minmax(0,8rem)]">
    <CardGroupCard
      v-for="plan in plans"
      :key="plan.name"
      :tone="plan.tone"
      class="aspect-[5/7] p-3"
    >
      <div>
        <p class="text-sm font-medium">{{ plan.name }}</p>
        <p class="text-2xl font-semibold tabular-nums">{{ plan.price }}</p>
        <p class="text-xs text-muted-foreground">per month</p>
      </div>
      <div class="flex flex-col gap-2 text-xs text-muted-foreground">
        <Separator />
        <p>{{ plan.seats }}</p>
        <p>{{ plan.storage }}</p>
      </div>
    </CardGroupCard>
  </CardGroup>
</template>
