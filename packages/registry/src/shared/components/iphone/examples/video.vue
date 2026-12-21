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
    width: 260,
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "A recording of a flower opening",
  },
);
const iphone = reactiveOmit(props, "width");
</script>

<template>
  <Iphone v-bind="iphone" :style="{ maxWidth: `${props.width}px` }" />
</template>
