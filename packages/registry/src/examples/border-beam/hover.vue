<script setup lang="ts">
import type { BorderBeamProps } from "../../components/border-beam";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: "#34d399",
  length: 10,
  lengthEnd: undefined,
  thickness: 2,
  duration: 5,
  delay: 0,
  revealOn: "hover",
  showOnTouch: true,
  colorMode: undefined,
});
</script>

<template>
  <BorderBeam
    v-bind="props"
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center rounded-xl border bg-card p-6 text-center"
  >
    <span class="text-sm font-medium">Hover to reveal</span>
  </BorderBeam>
</template>
