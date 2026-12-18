<script setup lang="ts">
import { MoonIcon, SunIcon } from "@lucide/vue";
import type { SwapAnimation } from "@sulaf/registry/reka/components/swap";

const animations: SwapAnimation[] = ["fade", "rotate", "flip", "scale"];
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <div v-for="animation in animations" :key="animation" class="flex flex-col items-center gap-2">
      <Swap
        :animation="animation"
        :aria-label="`Toggle theme, ${animation}`"
        class="size-12 rounded-full bg-muted/60 hover:bg-muted"
      >
        <SwapOn><MoonIcon class="size-5" /></SwapOn>
        <SwapOff><SunIcon class="size-5" /></SwapOff>
      </Swap>
      <span class="text-xs text-muted-foreground">{{ animation }}</span>
    </div>
  </div>
</template>
