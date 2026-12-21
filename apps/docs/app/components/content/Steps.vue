<script lang="ts" setup>
import { cn } from "cn";

const { level = 3 } = defineProps<{
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}>();
</script>

<template>
  <div
    :class="
      cn(
        'steps mb-12 ml-4 border-l pl-8 [counter-reset:step]',
        level === 1 && '[&>h1]:step',
        level === 2 && '[&>h2]:step',
        level === 3 && '[&>h3]:step',
        level === 4 && '[&>h4]:step',
        level === 5 && '[&>h5]:step',
        level === 6 && '[&>h6]:step',
      )
    "
  >
    <slot />
  </div>
</template>
