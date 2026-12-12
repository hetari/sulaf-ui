<script setup lang="ts">
import type { BorderBeamProps } from "../../components/border-beam";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: "#41b883",
  length: 10,
  lengthEnd: undefined,
  thickness: 1,
  duration: 5,
  delay: 0,
  revealOn: "always",
  showOnTouch: false,
  colorMode: undefined,
});
</script>

<template>
  <BorderBeam
    v-bind="props"
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
  >
    <span class="text-sm font-medium">Border Beam</span>
    <span class="text-xs text-muted-foreground">Wrap any card or button</span>
  </BorderBeam>
</template>
