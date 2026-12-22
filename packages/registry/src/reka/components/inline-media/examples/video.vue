<script setup lang="ts">
import { useMediaControls, useMounted, usePreferredReducedMotion } from "@vueuse/core";
import { useTemplateRef, watchEffect } from "vue";

const mounted = useMounted();
const reducedMotion = usePreferredReducedMotion();
const { playing } = useMediaControls(useTemplateRef<HTMLVideoElement>("video"));

// Not `autoplay`: the video must stay still for users who ask for reduced motion.
watchEffect(() => (playing.value = mounted.value && reducedMotion.value !== "reduce"));
</script>

<template>
  <p class="text-4xl font-semibold tracking-tight">
    Watch it
    <InlineMedia shape="pill" label="A flower that opens">
      <video
        ref="video"
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        muted
        loop
        playsinline
      />
    </InlineMedia>
    grow.
  </p>
</template>
