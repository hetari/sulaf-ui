<script setup lang="ts">
import type { InlineMediaProps } from "@sulaf/registry/reka/components/inline-media";

const props = withDefaults(defineProps<Omit<InlineMediaProps<string>, "items">>(), {
  index: undefined,
  defaultIndex: 0,
  interval: 2500,
  pauseOnHover: true,
  shape: "square",
  variant: "tile",
  transition: "blur",
  duration: 500,
  disableAnimation: true,
});
</script>

<template>
  <p class="text-4xl font-semibold tracking-tight">
    Still
    <InlineMedia v-slot="{ item }" v-bind="props" :items="['🪨', '🌊']">
      {{ item }}
    </InlineMedia>
    as a stone.
  </p>
</template>
