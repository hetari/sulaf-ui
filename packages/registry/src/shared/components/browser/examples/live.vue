<script setup lang="ts">
import type { BrowserProps } from "@sulaf/registry/shared/components/browser";
import { Button } from "@sulaf/ui/components/ui/button";

const props = withDefaults(defineProps<BrowserProps>(), { url: "northwind.example/pricing" });
const plans = [
  { name: "Starter", price: "$0" },
  { name: "Team", price: "$12" },
];
</script>

<template>
  <Browser v-bind="props" class="max-w-2xl">
    <div class="flex size-full flex-col items-center justify-center gap-3 bg-background p-4">
      <h3 class="text-sm font-medium">Pick a plan</h3>
      <div class="grid w-full max-w-sm grid-cols-2 gap-2">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="flex flex-col gap-1 rounded-xl bg-muted/60 p-3"
        >
          <span class="text-xs text-muted-foreground">{{ plan.name }}</span>
          <span class="text-lg font-medium tabular-nums">{{ plan.price }}</span>
        </div>
      </div>
      <Button size="sm">Start free</Button>
    </div>
  </Browser>
</template>
