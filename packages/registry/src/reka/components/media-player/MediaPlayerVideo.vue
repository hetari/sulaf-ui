<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed, useTemplateRef } from "vue";

import { VIDEO_TAGS, resolveSourceKind } from "./source";
import type { MediaPlayerVideoProps } from "./types";
import { type MediaElement, useMediaEngine } from "./useMediaEngine";

const props = withDefaults(defineProps<MediaPlayerVideoProps>(), {
  autoplay: undefined,
  loop: undefined,
  muted: undefined,
  playsinline: true,
});

const kind = computed(() => props.kind ?? resolveSourceKind(props.src));
const tag = computed(() => VIDEO_TAGS[kind.value]);

const media = useTemplateRef<MediaElement>("media");
useMediaEngine(media, kind, () => props.source);
</script>

<template>
  <!-- A string tag makes a plain element, so the app needs no custom element setup. -->
  <!-- Props and any other attribute or event go to the element. -->
  <component
    :is="tag"
    :key="tag"
    ref="media"
    :src="src"
    :poster="poster"
    :autoplay="autoplay"
    :loop="loop"
    :muted="muted"
    :preload="preload"
    :crossorigin="crossorigin"
    :playsinline="playsinline"
    :style="
      placeholder
        ? {
            backgroundImage: `url(${placeholder})`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }
        : undefined
    "
    data-slot="media-player-video"
    :class="cn('absolute inset-0 size-full object-contain', props.class)"
  >
    <slot />
  </component>
</template>
