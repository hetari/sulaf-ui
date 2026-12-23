<script setup lang="ts">
import type { AudioWaveformScrollerProps } from "@sulaf/registry/reka/components/audio-waveform-scroller";

const props = withDefaults(defineProps<AudioWaveformScrollerProps>(), { defaultZoom: 8 });
</script>

<template>
  <AudioPlayer src="/audio/song.mp3" title="Harbor lights" class="max-w-xl">
    <AudioWaveformScroller :key="props.defaultZoom" v-bind="props" />
    <div class="flex flex-wrap items-center gap-2">
      <AudioPlayerPlay />
      <AudioPlayerTime />
      <AudioPlayerSpeed class="ms-auto" />
    </div>
  </AudioPlayer>
</template>
