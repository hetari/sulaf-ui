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

const updates = [
  { name: "Ana", text: "Uploaded cover.png" },
  { name: "Omar", text: "Commented on the pricing page" },
  { name: "Lina", text: "Renamed the October report" },
  { name: "Sam", text: "Invited two people" },
];
</script>

<template>
  <Marquee v-bind="props" class="h-64 w-full max-w-xs">
    <Card
      v-for="update in updates"
      :key="update.name"
      class="w-full gap-1 rounded-xl border-0 bg-muted/60 p-4 shadow-none"
    >
      <CardTitle class="text-sm font-medium">{{ update.name }}</CardTitle>
      <CardDescription class="text-xs">{{ update.text }}</CardDescription>
    </Card>
  </Marquee>
</template>
