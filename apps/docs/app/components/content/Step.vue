<script lang="ts" setup>
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <h3
    :class="cn('mt-8 scroll-m-32 font-heading text-lg font-medium tracking-[-0.01em]', props.class)"
  >
    <slot mdc-unwrap="p" />
  </h3>
</template>
