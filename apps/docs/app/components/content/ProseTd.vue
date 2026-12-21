<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <td
    :class="
      cn(
        'border-t px-3 py-2.5 text-start [&_code]:border [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-sans [&_code]:text-xs [&_code]:font-medium',
        props.class,
      )
    "
  >
    <slot />
  </td>
</template>

<style scoped>
td[align="center"] {
  text-align: center;
}
td[align="right"] {
  text-align: right;
}
</style>
