<script setup lang="ts">
import { MoonIcon, SunIcon } from "@lucide/vue";
import type { SwapProps } from "@sulaf/registry/reka/components/swap";

const props = withDefaults(defineProps<SwapProps>(), {
  swapped: undefined,
  defaultSwapped: false,
  activationMode: "click",
  animation: "rotate",
  disableAnimation: true,
});
</script>

<template>
  <Swap
    v-bind="props"
    aria-label="Toggle theme"
    class="size-10 rounded-full bg-muted/60 hover:bg-muted"
  >
    <SwapOn><MoonIcon class="size-5" /></SwapOn>
    <SwapOff><SunIcon class="size-5" /></SwapOff>
  </Swap>
</template>
