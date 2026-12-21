<script setup lang="ts">
import type { AndroidProps } from "@sulaf/registry/shared/components/android";
import { reactiveOmit } from "@vueuse/core";

const props = withDefaults(
  defineProps<
    AndroidProps & {
      /** Widest the phone gets, in pixels. @preview min=160 max=400 step=10 */
      width?: number;
    }
  >(),
  {
    width: 280,
    src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80",
    alt: "A city skyline",
  },
);
const android = reactiveOmit(props, "width");
</script>

<template>
  <Android v-bind="android" :style="{ maxWidth: `${props.width}px` }" />
</template>
