<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { Card, CardDescription, CardTitle } from "@sulaf/ui/components/ui/card";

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
    :as="Card"
    class="flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 p-6 text-center"
  >
    <CardTitle class="text-sm font-medium">Border Beam</CardTitle>
    <CardDescription class="text-xs">Wrap any card or button</CardDescription>
  </BorderBeam>
</template>
