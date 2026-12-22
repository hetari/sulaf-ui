<script setup lang="ts">
import { RepeatIcon } from "@lucide/vue";
import type { AudioRegion } from "@sulaf/registry/reka/components/audio-player";
import { formatAudioTime } from "@sulaf/registry/reka/components/audio-player";
import type { AudioWaveformLoopProps } from "@sulaf/registry/reka/components/audio-waveform";
import { ref, watch } from "vue";

const props = withDefaults(defineProps<AudioWaveformLoopProps>(), {
  defaultValue: () => [8, 16],
  step: 0.1,
  minStepsBetweenThumbs: 5,
  startLabel: "Loop start",
  endLabel: "Loop end",
});

const region = ref<AudioRegion | null>(props.defaultValue);
watch(
  () => props.defaultValue,
  (next) => (region.value = next),
);
</script>

<template>
  <AudioPlayer src="/audio/song.mp3" title="Harbor lights" class="max-w-xl">
    <AudioWaveform class="h-20">
      <AudioWaveformLoop v-bind="props" v-model="region" />
    </AudioWaveform>
    <div class="flex flex-wrap items-center gap-2">
      <AudioPlayerPlay />
      <AudioPlayerTime />
      <span v-if="region" dir="ltr" class="text-muted-foreground ms-auto text-sm tabular-nums">
        {{ formatAudioTime(region[0]) }}–{{ formatAudioTime(region[1]) }}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        :class="['aria-pressed:bg-muted pointer-coarse:h-11', !region && 'ms-auto']"
        :aria-pressed="region !== null"
        @click="region = region ? null : (props.defaultValue ?? [8, 16])"
      >
        <RepeatIcon />
        Loop
      </Button>
    </div>
  </AudioPlayer>
</template>
