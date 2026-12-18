<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { Card, CardDescription, CardTitle } from "@sulaf/ui/components/ui/card";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: () => ["#22d3ee", "#e879f9"],
  length: 12,
  lengthEnd: 18,
  thickness: 3,
  duration: 15,
  delay: -1,
  revealOn: "always",
  showOnTouch: false,
  colorMode: "comet",
});
</script>

<template>
  <BorderBeam
    v-bind="props"
    :as="Card"
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 p-6 text-center rounded-2xl border-0 bg-muted/40 shadow-none"
  >
    <CardTitle class="text-sm font-medium">Cyan → Magenta</CardTitle>
    <CardDescription class="text-xs">Two-tone comet</CardDescription>
  </BorderBeam>
</template>
