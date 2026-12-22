<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed, useTemplateRef } from "vue";

import { VIDEO_TAGS, resolveSourceKind } from "./source";
import type { VideoPlayerVideoProps } from "./types";
import { type MediaElement, useVideoEngine } from "./useVideoEngine";

const props = withDefaults(defineProps<VideoPlayerVideoProps>(), {
  autoplay: undefined,
  loop: undefined,
  muted: undefined,
  playsinline: true,
});

defineSlots<{
  /** `<track>` elements: captions, chapters and preview frames. */
  default?: () => unknown;
}>();

const kind = computed(() => props.kind ?? resolveSourceKind(props.src));
const tag = computed(() => VIDEO_TAGS[kind.value]);

const media = useTemplateRef<MediaElement>("media");
useVideoEngine(media, kind, () => props.source);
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
    :muted="muted ?? (autoplay || undefined)"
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
    data-slot="video-player-video"
    :class="
      cn(
        'absolute inset-0 size-full object-contain',
        // Captions move above the controls while they show. Firefox has no such pseudo-element.
        'not-in-data-[controls-hidden]:[&::-webkit-media-text-track-container]:-translate-y-24',
        'group-has-focus-visible/player:[&::-webkit-media-text-track-container]:-translate-y-24',
        'motion-safe:[&::-webkit-media-text-track-container]:transition-[translate] motion-safe:[&::-webkit-media-text-track-container]:duration-240 motion-safe:[&::-webkit-media-text-track-container]:ease-[cubic-bezier(0.77,0,0.175,1)]',
        props.class,
      )
    "
  >
    <slot />
  </component>
</template>
