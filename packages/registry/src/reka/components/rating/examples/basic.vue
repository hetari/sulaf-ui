<script setup lang="ts">
import type { RatingProps } from "@sulaf/registry/reka/components/rating";

const props = withDefaults(defineProps<RatingProps>(), {
  defaultValue: 3,
  length: 5,
  hoverable: true,
  loop: true,
  clearable: false,
  disabled: false,
});
</script>

<template>
  <Rating v-bind="props" :key="props.defaultValue" />
</template>
