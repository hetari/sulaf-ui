<script setup lang="ts">
import type { MarqueeProps } from "@sulaf/registry/reka/components/marquee";
import { Card, CardDescription, CardTitle } from "@sulaf/ui/components/ui/card";

const props = withDefaults(defineProps<MarqueeProps>(), {
  orientation: "vertical",
  speed: 30,
  gap: 12,
  pauseOnHover: true,
  fade: true,
});

const reviews = [
  { name: "Ana", text: "Easy to install." },
  { name: "Omar", text: "Small and clear." },
  { name: "Lina", text: "Works with RTL." },
  { name: "Sam", text: "Smooth and calm." },
];
</script>

<template>
  <Marquee v-bind="props" class="h-64 w-full max-w-xs">
    <Card
      v-for="review in reviews"
      :key="review.name"
      class="w-full gap-1 rounded-xl border-0 bg-muted/60 p-4 shadow-none"
    >
      <CardTitle class="text-sm">{{ review.name }}</CardTitle>
      <CardDescription class="text-xs">{{ review.text }}</CardDescription>
    </Card>
  </Marquee>
</template>
