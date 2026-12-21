<script setup lang="ts">
import type { BrowserProps } from "@sulaf/registry/shared/components/browser";

const props = withDefaults(defineProps<BrowserProps>(), {
  url: "sulaf-qzfg8h.cranl.net/changelog",
  mode: "simple",
  ratio: 1.78,
  videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  alt: "A recording of a flower opening",
});
</script>

<template>
  <Browser v-bind="props" class="max-w-2xl" />
</template>
