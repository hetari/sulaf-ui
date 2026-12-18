<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { Card, CardTitle } from "@sulaf/ui/components/ui/card";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: () => ["#f87171", "#fbbf24", "#4ade80", "#22d3ee", "#60a5fa", "#a78bfa"],
  length: 10,
  thickness: 2,
  duration: 10,
  delay: 0,
  revealOn: "always",
  showOnTouch: false,
  colorMode: "spectrum",
});
</script>

<template>
  <BorderBeam
    v-bind="props"
    :as="Card"
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 p-6 text-center rounded-2xl border-0 bg-muted/40 shadow-none"
  >
    <CardTitle class="text-sm font-medium">Rainbow spectrum</CardTitle>
  </BorderBeam>
</template>
