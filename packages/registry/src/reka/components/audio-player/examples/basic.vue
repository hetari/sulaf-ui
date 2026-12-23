<script setup lang="ts">
import type { AudioPlayerProps } from "@sulaf/registry/reka/components/audio-player";

const props = withDefaults(defineProps<AudioPlayerProps>(), {
  src: "/audio/song.mp3",
  title: "Harbor lights",
  description: "Sulaf sample",
  cover: "/audio/cover.svg",
  exclusive: true,
  rememberRate: false,
});
</script>

<template>
  <AudioPlayer :key="props.defaultRate" v-bind="props" class="max-w-md" />
</template>
