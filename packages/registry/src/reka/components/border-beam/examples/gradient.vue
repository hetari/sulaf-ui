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
  thickness: 2,
  duration: 5,
  delay: 0,
  revealOn: "always",
  showOnTouch: false,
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
  <div class="isolate w-full max-w-sm">
    <BorderBeam
      v-bind="props"
      :as="Card"
      class="flex min-h-40 w-full flex-col items-center justify-center gap-1 p-6 text-center rounded-2xl border-0 bg-muted shadow-none"
    >
      <div
        aria-hidden="true"
        class="absolute inset-0 -z-10 rounded-2xl opacity-60 blur-xl"
        :style="glow"
      />
      <CardTitle class="text-sm font-medium">Gradient glow</CardTitle>
      <CardDescription class="text-xs">Turns with the beam</CardDescription>
    </BorderBeam>
  </div>
</template>
