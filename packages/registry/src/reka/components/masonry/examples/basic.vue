<script setup lang="ts">
import type { MasonryProps } from "..";

const props = withDefaults(defineProps<MasonryProps>(), {
  columnWidth: 160,
  gap: 12,
  linear: false,
});

const heights = [120, 180, 96, 150, 210, 110, 170, 130, 90, 190, 140, 100];
const items = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  height: heights[i % heights.length]!,
}));
</script>

<template>
  <Masonry v-bind="props" class="w-full max-w-2xl">
    <MasonryItem
      v-for="item in items"
      :key="item.id"
      class="flex items-center justify-center rounded-lg border bg-card text-sm text-muted-foreground"
      :style="{ height: `${item.height}px` }"
    >
      {{ item.id }}
    </MasonryItem>
  </Masonry>
</template>
