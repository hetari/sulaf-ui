<script setup lang="ts">
import type { RatingProps } from "@sulaf/registry/reka/components/rating";

const props = withDefaults(defineProps<RatingProps>(), {
  defaultValue: 3,
  hoverable: true,
  loop: true,
  disableAnimation: true,
});
</script>

<template>
  <Rating v-bind="props" :key="props.defaultValue" />
</template>
