<script setup lang="ts">
import { watchImmediate } from "@vueuse/core";
import { computed, ref } from "vue";

import { AudioPlayerPlay, injectAudioPlayerContext } from "../audio-player";
import { AudioWaveform } from "../audio-waveform";
import type { AudioClipProps } from "./types";

const props = defineProps<AudioClipProps>();
const player = injectAudioPlayerContext();

const found = ref<{ bpm?: number; key?: string }>({});

// Reads the tempo and key from the sound, only for the values you did not give.
watchImmediate(
  () => (props.analyze ? player.instance.value : null),
  async (instance) => {
    found.value = {};
    if (!instance) return;
    const [bpm, key] = await Promise.all([
      props.clip.bpm ? undefined : instance.stat("bpm").catch(() => undefined),
      props.clip.key
        ? undefined
        : // `pcp` needs no GPL package.
          instance.stat("key", { method: "pcp" }).catch(() => undefined),
    ]);
    if (player.instance.value !== instance) return;
    const label = Array.isArray(key) ? key[0]?.label : key?.label;
    found.value = { bpm: bpm ? Math.round(bpm as number) : undefined, key: label };
  },
);

const bpm = computed(() => props.clip.bpm ?? found.value.bpm);
const key = computed(() => props.clip.key ?? found.value.key);
</script>

<template>
  <AudioPlayerPlay
    :label="`${player.playing.value ? 'Pause' : player.ended.value ? 'Replay' : 'Play'} ${clip.title}`"
  />
  <div class="min-w-0 flex-1 @md:w-44 @md:flex-none">
    <p class="truncate text-sm font-medium" :title="clip.title">{{ clip.title }}</p>
    <p class="text-muted-foreground truncate text-xs tabular-nums">
      {{ bpm ? `${bpm} BPM` : "No tempo" }} · {{ key ?? "No key" }}
    </p>
  </div>
  <AudioWaveform
    :label="`Seek ${clip.title}`"
    class="h-10 w-full pointer-coarse:h-11 @md:w-auto @md:min-w-32 @md:flex-1"
  />
</template>
