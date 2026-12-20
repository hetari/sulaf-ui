<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <h1
    :class="
      cn(
        'mt-8 scroll-m-28 font-heading text-4xl leading-[1.08] font-medium tracking-[-0.03em]',
        props.class,
      )
    "
  >
    <slot />
  </h1>
</template>
