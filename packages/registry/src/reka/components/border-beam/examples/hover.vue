<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { Card } from "@sulaf/ui/components/ui/card";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  color: "#34d399",
  length: 10,
  thickness: 2,
  duration: 5,
  delay: 0,
  revealOn: "hover",
  showOnTouch: true,
});
</script>

<template>
  <BorderBeam
    v-bind="props"
    :as="Card"
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center p-6 text-center rounded-xl border-0 bg-muted/40 shadow-none"
  >
    <p class="text-sm leading-none font-medium">Hover to reveal</p>
  </BorderBeam>
</template>
