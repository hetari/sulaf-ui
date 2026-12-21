<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

defineOptions({
  inheritAttrs: false,
});

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <div
    tabindex="0"
    role="group"
    aria-label="Scrollable table"
    class="my-6 no-scrollbar w-full overflow-y-auto rounded-xl border bg-card p-1 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
  >
    <table
      :class="cn('w-full border-separate border-spacing-0 text-sm', props.class)"
      v-bind="$attrs"
    >
      <slot />
    </table>
  </div>
</template>
