<script setup lang="ts">
import type { BorderBeamProps } from "../../components/border-beam";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: "#f87171",
  length: 10,
  lengthEnd: undefined,
  thickness: 1,
  duration: 17,
  delay: 0,
  revealOn: "press",
  showOnTouch: false,
  colorMode: undefined,
});
</script>

<template>
  <BorderBeam
    v-bind="props"
    class="flex min-h-40 w-full max-w-sm select-none flex-col items-center justify-center rounded-xl border bg-card p-6 text-center"
  >
    <span class="text-sm font-medium">Press to reveal</span>
  </BorderBeam>
</template>
