<script setup lang="ts">
import { MoonIcon, SunIcon } from "@lucide/vue";
</script>

<template>
  <div class="flex items-center gap-6">
    <Swap disabled aria-label="Toggle theme, off" class="size-10 rounded-md border">
      <SwapOn><MoonIcon class="size-5" /></SwapOn>
      <SwapOff><SunIcon class="size-5" /></SwapOff>
    </Swap>
    <Swap disabled default-swapped aria-label="Toggle theme, on" class="size-10 rounded-md border">
      <SwapOn><MoonIcon class="size-5" /></SwapOn>
      <SwapOff><SunIcon class="size-5" /></SwapOff>
    </Swap>
  </div>
</template>
