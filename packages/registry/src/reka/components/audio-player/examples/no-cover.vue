<script setup lang="ts">
import type { AudioPlayerProps } from "@sulaf/registry/reka/components/audio-player";

const props = withDefaults(defineProps<AudioPlayerProps>(), {
  src: "/audio/chords.mp3",
  label: "Voice note",
  exclusive: true,
  rememberRate: false,
});
</script>

<template>
  <AudioPlayer v-bind="props" class="max-w-md flex-row flex-wrap items-center">
    <AudioPlayerPlay />
    <AudioPlayerSeek class="min-w-32 flex-1" />
    <AudioPlayerTime mode="remaining" />
    <AudioPlayerVolume />
    <AudioPlayerSpeed :speeds="[1, 1.5, 2]" />
  </AudioPlayer>
</template>
