<script setup lang="ts">
import type { RatingProps } from "@sulaf/registry/reka/components/rating";
import { ref, watchEffect } from "vue";

const props = withDefaults(defineProps<RatingProps>(), {
  defaultValue: 4,
  hoverable: true,
  loop: true,
  clearable: true,
});

const rating = ref<number>();
// Lets the Customize panel set the value.
watchEffect(() => (rating.value = props.defaultValue));
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <Rating v-bind="props" v-model="rating" />
    <p class="text-sm text-muted-foreground tabular-nums">Value: {{ rating }}</p>
  </div>
</template>
