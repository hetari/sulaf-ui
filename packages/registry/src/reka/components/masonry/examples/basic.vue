<script setup lang="ts">
import type { MasonryProps } from "@sulaf/registry/reka/components/masonry";

const props = withDefaults(defineProps<MasonryProps>(), {
  columnWidth: 160,
  gap: 12,
  linear: false,
});

const items = [120, 180, 96, 150, 210, 110].map((height, i) => ({ id: i + 1, height }));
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
