<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <th
    :class="
      cn(
        'bg-muted/50 px-3 py-2 text-start text-xs font-medium first:rounded-s-lg last:rounded-e-lg',
        props.class,
      )
    "
  >
    <slot />
  </th>
</template>

<style scoped>
th[align="center"] {
  text-align: center;
}
th[align="right"] {
  text-align: right;
}
</style>
