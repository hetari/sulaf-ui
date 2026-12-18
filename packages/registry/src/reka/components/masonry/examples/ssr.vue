<script setup lang="ts">
import type { MasonryProps } from "@sulaf/registry/reka/components/masonry";

const props = withDefaults(defineProps<MasonryProps>(), {
  columnWidth: 160,
  gap: 12,
  defaultWidth: 672,
});

const items = [120, 180, 96, 150, 210, 110].map((height, i) => ({ id: i + 1, height }));
</script>

<template>
  <Masonry v-bind="props" class="w-full max-w-2xl">
    <MasonryItem
      v-for="item in items"
      :key="item.id"
      class="flex items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground"
      :style="{ height: `${item.height}px` }"
    >
      {{ item.id }}
    </MasonryItem>
    <!-- The server renders this, then the items replace it. -->
    <template #fallback>
      <div class="grid grid-cols-4 gap-3">
        <Skeleton
          v-for="item in items"
          :key="item.id"
          class="rounded-xl"
          :style="{ height: `${item.height}px` }"
        />
      </div>
    </template>
  </Masonry>
</template>
