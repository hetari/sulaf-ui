<script lang="ts" setup>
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
        'max-w-2xl text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance text-foreground',
        props.class ?? '',
      )
    "
  >
    <slot />
  </h1>
</template>
