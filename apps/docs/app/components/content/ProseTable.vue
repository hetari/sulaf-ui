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
    class="my-6 no-scrollbar w-full overflow-y-auto rounded-xl border outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
  >
    <table
      :class="
        cn(
          'relative w-full overflow-hidden border-none text-sm [&_tbody_tr:last-child]:border-b-0',
          props.class,
        )
      "
      v-bind="$attrs"
    >
      <slot />
    </table>
  </div>
</template>
