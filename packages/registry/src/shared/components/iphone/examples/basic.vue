<script setup lang="ts">
import type { IphoneProps } from "@sulaf/registry/shared/components/iphone";
import { reactiveOmit } from "@vueuse/core";

const props = withDefaults(
  defineProps<
    IphoneProps & {
      /** Widest the phone gets, in pixels. @preview min=160 max=400 step=10 */
      width?: number;
    }
  >(),
  {
    width: 280,
    src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
    alt: "A mountain lake under a cloudy sky",
  },
);
const iphone = reactiveOmit(props, "width");
</script>

<template>
  <Iphone v-bind="iphone" :style="{ maxWidth: `${props.width}px` }" />
</template>
