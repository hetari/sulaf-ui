<script setup lang="ts">
import { buildBorderBeamGradient } from "@sulaf/registry/reka/components/border-beam";
import type {
  BorderBeamColorStops,
  BorderBeamProps,
} from "@sulaf/registry/reka/components/border-beam";
import { Card, CardDescription, CardTitle } from "@sulaf/ui/components/ui/card";
import { computed } from "vue";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: () => ["#f87171", "#fbbf24", "#4ade80", "#60a5fa", "#a78bfa"],
  length: 10,
  lengthEnd: undefined,
  thickness: 2,
  duration: 5,
  delay: 0,
  revealOn: "always",
  showOnTouch: false,
  colorMode: undefined,
});

const glow = computed(() => ({
  background: buildBorderBeamGradient(
    props.color as BorderBeamColorStops,
    props.length,
    props.colorMode,
    props.lengthEnd,
  ),
}));
</script>

<template>
  <div class="relative w-full max-w-sm">
    <div aria-hidden="true" class="absolute inset-0 rounded-xl opacity-60 blur-xl" :style="glow" />
    <BorderBeam
      v-bind="props"
      :as="Card"
      class="flex min-h-40 w-full flex-col items-center justify-center gap-1 p-6 text-center"
    >
      <CardTitle class="text-sm font-medium">Gradient glow</CardTitle>
      <CardDescription class="text-xs">Made with buildBorderBeamGradient</CardDescription>
    </BorderBeam>
  </div>
</template>
