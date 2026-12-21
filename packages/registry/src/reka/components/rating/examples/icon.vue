<script setup lang="ts">
import { HeartIcon } from "@lucide/vue";
import type { RatingProps } from "@sulaf/registry/reka/components/rating";

const props = withDefaults(defineProps<RatingProps>(), {
  defaultValue: 4,
  hoverable: true,
  loop: true,
});
</script>

<template>
  <Rating
    v-bind="props"
    :key="props.defaultValue"
    aria-label="Favorite level"
    class="text-4xl text-destructive"
  >
    <template #icon><HeartIcon /></template>
  </Rating>
</template>
