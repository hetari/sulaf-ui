<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed, useTemplateRef } from "vue";

import { resolveSourceKind } from "./source";
import type { MediaPlayerAudioProps } from "./types";
import { type MediaElement, useMediaEngine } from "./useMediaEngine";

const props = withDefaults(defineProps<MediaPlayerAudioProps>(), {
  autoplay: undefined,
  loop: undefined,
  muted: undefined,
});

// There is no hls.js audio element, so HLS audio plays in a hidden video element.
const kind = computed(() => (resolveSourceKind(props.src) === "hls" ? "hls" : "file"));
const tag = computed(() => (kind.value === "hls" ? "hlsjs-video" : "audio"));

const media = useTemplateRef<MediaElement>("media");
useMediaEngine(media, kind, () => props.source);
</script>

<template>
  <!-- Props and any other attribute or event go to the element. -->
  <component
    :is="tag"
    :key="tag"
    ref="media"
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
