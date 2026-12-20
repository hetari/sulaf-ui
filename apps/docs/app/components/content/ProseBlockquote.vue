<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <blockquote :class="cn('mt-6 rounded-xl bg-muted/60 px-4 py-3', props.class)">
    <slot />
  </blockquote>
</template>
