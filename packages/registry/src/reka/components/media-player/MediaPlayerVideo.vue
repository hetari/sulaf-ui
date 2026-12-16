<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed, watchEffect } from "vue";

import { VIDEO_TAGS, loadMedia, resolveSourceKind } from "./source";
import type { MediaPlayerVideoProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerVideoProps>(), {
  autoplay: undefined,
  loop: undefined,
  muted: undefined,
  playsinline: true,
});

const kind = computed(() => props.kind ?? resolveSourceKind(props.src));
const tag = computed(() => VIDEO_TAGS[kind.value]);

// Each engine loads in the browser, only when a source needs it.
watchEffect(() => {
  if (typeof window !== "undefined") void loadMedia(kind.value);
});
</script>

<template>
  <!-- A string tag makes a plain element, so the app needs no custom element setup. -->
  <component
    :is="tag"
    :key="tag"
    :src="src"
    :poster="poster"
    :autoplay="autoplay"
    :loop="loop"
    :muted="muted"
    :preload="preload"
    :crossorigin="crossorigin"
    :playsinline="playsinline"
    data-slot="media-player-video"
    :class="cn('absolute inset-0 size-full object-contain', props.class)"
  >
    <slot />
  </component>
</template>
