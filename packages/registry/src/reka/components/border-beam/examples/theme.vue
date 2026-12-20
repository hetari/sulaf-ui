<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { Card, CardDescription } from "@sulaf/ui/components/ui/card";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: () => ({
    light: ["#0ea5e9", "#a855f7", "#ec4899", "#0ea5e9"],
    dark: ["#22d3ee", "#c084fc", "#fb7185", "#22d3ee"],
  }),
  length: 10,
  thickness: 2,
  duration: 12.5,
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
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 p-6 text-center rounded-xl border-0 bg-muted/40 shadow-none"
  >
    <p class="text-sm leading-none font-medium">Spectrum per theme</p>
    <CardDescription class="text-xs">Toggle site color mode</CardDescription>
  </BorderBeam>
</template>
