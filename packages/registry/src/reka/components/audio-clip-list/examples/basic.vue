<script setup lang="ts">
import type { AudioClipListProps } from "@sulaf/registry/reka/components/audio-clip-list";

const props = withDefaults(defineProps<AudioClipListProps>(), {
  clips: () => [
    { src: "/audio/drums.mp3", title: "Studio drums", bpm: 120 },
    { src: "/audio/bass.mp3", title: "Low walk", bpm: 90, key: "A minor" },
    { src: "/audio/chords.mp3", title: "Open chords", bpm: 100, key: "C major" },
  ],
});
</script>

<template>
  <AudioClipList v-bind="props" class="max-w-2xl" />
</template>
