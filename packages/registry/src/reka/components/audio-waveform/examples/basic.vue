<script setup lang="ts">
import type { AudioWaveformProps } from "@sulaf/registry/reka/components/audio-waveform";

const props = withDefaults(defineProps<AudioWaveformProps>(), { label: "Seek" });
</script>

<template>
  <AudioPlayer src="/audio/song.mp3" title="Harbor lights" class="max-w-xl">
    <AudioWaveform v-bind="props" />
    <div class="flex flex-wrap items-center gap-2">
      <AudioPlayerPlay />
      <AudioPlayerTime />
      <AudioPlayerSpeed class="ms-auto" />
    </div>
  </AudioPlayer>
</template>
