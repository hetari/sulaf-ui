<script setup lang="ts">
import type { SwapProps } from "@sulaf/registry/reka/components/swap";

const props = withDefaults(defineProps<SwapProps>(), {
  swapped: undefined,
  defaultSwapped: false,
  activationMode: "hover",
  animation: "flip",
});
</script>

<template>
  <Swap v-bind="props" class="h-40 w-64 rounded-2xl">
    <SwapOn
      class="flex size-full flex-col justify-center gap-1 rounded-2xl bg-primary p-6 text-primary-foreground"
    >
      <p class="text-sm font-medium">Built on Reka UI</p>
      <p class="text-xs opacity-80">Open source, and yours to edit after you install it.</p>
    </SwapOn>
    <SwapOff class="flex size-full flex-col justify-center gap-1 rounded-2xl bg-muted p-6">
      <p class="text-lg font-semibold">Sulaf</p>
      <p class="text-xs text-muted-foreground">Hover or tap to flip</p>
    </SwapOff>
  </Swap>
</template>
