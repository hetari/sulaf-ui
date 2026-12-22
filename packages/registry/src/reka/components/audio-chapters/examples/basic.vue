<script setup lang="ts">
import type { AudioChaptersProps } from "@sulaf/registry/reka/components/audio-chapters";

const props = withDefaults(defineProps<AudioChaptersProps>(), {
  chapters: () => [
    { start: 0, title: "Intro" },
    { start: 8, title: "Drums and bass come in" },
    { start: 24, title: "Melody" },
    { start: 40, title: "Break" },
    { start: 48, title: "Outro" },
  ],
});
</script>

<template>
  <AudioPlayer src="/audio/song.mp3" title="Harbor lights" class="max-w-md">
    <p class="text-sm font-medium">Harbor lights</p>
    <AudioPlayerSeek />
    <div class="flex flex-wrap items-center gap-2">
      <AudioPlayerPlay />
      <AudioPlayerTime />
      <AudioPlayerSpeed class="ms-auto" />
    </div>
    <AudioChapters v-bind="props" />
  </AudioPlayer>
</template>
