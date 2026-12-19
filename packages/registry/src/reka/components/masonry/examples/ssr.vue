<script setup lang="ts">
import type { MasonryProps } from "@sulaf/registry/reka/components/masonry";

const props = withDefaults(defineProps<MasonryProps>(), {
  columnWidth: 160,
  gap: 12,
  defaultWidth: 672,
});

const items = [120, 180, 96, 150, 210, 110].map((height, i) => ({ id: i + 1, height }));
// The items in each column at `defaultWidth`, so nothing moves when they replace the skeletons.
const columns = [
  [items[0]!, items[4]!],
  [items[1]!, items[5]!],
  [items[2]!, items[3]!],
];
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
      <div aria-hidden="true" class="flex items-start gap-3">
        <div v-for="(column, index) in columns" :key="index" class="flex flex-1 flex-col gap-3">
          <Skeleton
            v-for="item in column"
            :key="item.id"
            class="rounded-xl"
            :style="{ height: `${item.height}px` }"
          />
        </div>
      </div>
    </template>
  </Masonry>
</template>
