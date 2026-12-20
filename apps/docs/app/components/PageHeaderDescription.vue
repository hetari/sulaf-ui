<script lang="ts" setup>
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <p
    :class="cn('max-w-3xl text-lg leading-[1.55] text-balance text-muted-foreground', props.class)"
  >
    <slot />
  </p>
</template>
