<script setup lang="ts">
import type { BorderBeamProps } from "../../components/border-beam";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: () => ({
    light: ["#0ea5e9", "#a855f7", "#ec4899", "#0ea5e9"],
    dark: ["#22d3ee", "#c084fc", "#fb7185", "#22d3ee"],
  }),
  length: 10,
  lengthEnd: undefined,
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
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
  >
    <span class="text-sm font-medium">Spectrum per theme</span>
    <span class="text-xs text-muted-foreground">Toggle site color mode</span>
  </BorderBeam>
</template>
