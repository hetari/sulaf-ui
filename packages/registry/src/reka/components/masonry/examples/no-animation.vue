<script setup lang="ts">
import type { MasonryProps } from "@sulaf/registry/reka/components/masonry";
import { computed, shallowRef } from "vue";

const props = withDefaults(defineProps<MasonryProps>(), {
  columnWidth: 160,
  gap: 12,
  linear: false,
  disableAnimation: true,
});

const tall = shallowRef(false);
const items = computed(() =>
  [120, 180, 96, 150, 210, 110].map((height, i) => ({
    id: i + 1,
    height: i === 0 && tall.value ? 280 : height,
  })),
);
</script>

<template>
  <div class="flex w-full max-w-2xl flex-col items-center gap-4">
    <Button variant="outline" size="sm" @click="tall = !tall">Resize first item</Button>
    <Masonry v-bind="props">
      <MasonryItem
        v-for="item in items"
        :key="item.id"
        class="flex items-center justify-center rounded-lg border bg-card text-sm text-muted-foreground"
        :style="{ height: `${item.height}px` }"
      >
        {{ item.id }}
      </MasonryItem>
    </Masonry>
  </div>
</template>
