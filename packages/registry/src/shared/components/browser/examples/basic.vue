<script setup lang="ts">
import type { BrowserProps } from "@sulaf/registry/shared/components/browser";
import { reactiveOmit } from "@vueuse/core";

type Props = BrowserProps & {
  /** Preview width. @preview min=280 max=800 step=20 */
  width?: number;
};

const props = withDefaults(defineProps<Props>(), {
  url: "sulaf-qzfg8h.cranl.net",
  mode: "default",
  ratio: 1.6,
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
  alt: "A website with a photo of a mountain lake",
  width: 640,
});
const browser = reactiveOmit(props, "width");
</script>

<template>
  <div class="max-w-full" :style="{ width: `${props.width}px` }">
    <Browser v-bind="browser" />
  </div>
</template>
