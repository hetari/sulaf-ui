<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { Card, CardTitle } from "@sulaf/ui/components/ui/card";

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
    :as="Card"
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center p-6 text-center"
  >
    <CardTitle class="text-sm font-medium">Hover to reveal</CardTitle>
  </BorderBeam>
</template>
