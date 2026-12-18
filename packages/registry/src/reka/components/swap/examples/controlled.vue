<script setup lang="ts">
import { MoonIcon, SunIcon } from "@lucide/vue";
import { ref } from "vue";

const swapped = ref(false);
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <Swap
      v-model:swapped="swapped"
      animation="rotate"
      aria-label="Toggle theme"
      class="size-10 rounded-full bg-muted/60 hover:bg-muted"
    >
      <SwapOn><MoonIcon class="size-5" /></SwapOn>
      <SwapOff><SunIcon class="size-5" /></SwapOff>
    </Swap>
    <div class="flex items-center gap-2">
      <Switch id="swap-controlled" v-model="swapped" />
      <Label for="swap-controlled">{{ swapped ? "Dark" : "Light" }}</Label>
    </div>
  </div>
</template>
