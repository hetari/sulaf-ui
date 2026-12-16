<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed, watchEffect } from "vue";

import { loadMedia, resolveSourceKind } from "./source";
import type { MediaPlayerAudioProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerAudioProps>(), {
  autoplay: undefined,
  loop: undefined,
  muted: undefined,
});

const isHls = computed(() => resolveSourceKind(props.src) === "hls");
// There is no hls.js audio element, so HLS audio plays in a hidden video element.
const tag = computed(() => (isHls.value ? "hlsjs-video" : "audio"));

watchEffect(() => {
  if (typeof window !== "undefined" && isHls.value) void loadMedia("hls");
});
</script>

<template>
  <component
    :is="tag"
    :key="tag"
    :src="src"
    :autoplay="autoplay"
    :loop="loop"
    :muted="muted"
    :preload="preload"
    :crossorigin="crossorigin"
    data-slot="media-player-audio"
    :class="cn('hidden', props.class)"
  >
    <slot />
  </component>
</template>
