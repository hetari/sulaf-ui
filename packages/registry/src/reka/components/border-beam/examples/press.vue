<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { Button } from "@sulaf/ui/components/ui/button";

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
    :as="Button"
    type="button"
    variant="outline"
    class="flex h-auto min-h-40 w-full max-w-sm select-none rounded-xl p-6"
  >
    <span class="text-sm font-medium">Press to reveal</span>
  </BorderBeam>
</template>
