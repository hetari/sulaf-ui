<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnBeforeUnmount, watchImmediate } from "@vueuse/core";
import { SliderRange, SliderRoot, SliderThumb, SliderTrack, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectAudioPlayerContext, spokenAudioTime } from "../audio-player";
import type { AudioRegion } from "../audio-player";
import type { AudioWaveformLoopEmits, AudioWaveformLoopProps } from "./types";

const props = withDefaults(defineProps<AudioWaveformLoopProps>(), {
  defaultValue: null,
  step: 0.1,
  minStepsBetweenThumbs: 5,
  startLabel: "Loop start",
  endLabel: "Loop end",
});
const emit = defineEmits<AudioWaveformLoopEmits>();
const player = injectAudioPlayerContext();
const forwarded = useForwardProps(
  reactiveOmit(props, "class", "modelValue", "defaultValue", "startLabel", "endLabel"),
);

// `default: undefined` keeps an absent model apart from `null`, which means no loop.
const model = defineModel<AudioRegion | null | undefined>({ default: undefined });
const region = computed({
  get: () => (model.value === undefined ? props.defaultValue : model.value),
  set: (value) => (model.value = value),
});

watchImmediate(
  () => region.value && ([...region.value] as AudioRegion),
  (next) => (player.loopRegion.value = next ?? null),
);
tryOnBeforeUnmount(() => (player.loopRegion.value = null));
</script>

<template>
  <!-- The root takes no pointer, so a click between the two handles still seeks. -->
  <SliderRoot
    v-if="region"
    v-bind="forwarded"
    dir="ltr"
    :model-value="region"
    :max="player.duration.value || 1"
    data-slot="audio-waveform-loop"
    :class="cn('pointer-events-none absolute inset-0 flex touch-none select-none', props.class)"
    @update:model-value="(values) => (region = values as AudioRegion)"
    @value-commit="(values) => emit('valueCommit', values)"
  >
    <SliderTrack class="relative h-full grow">
      <SliderRange class="bg-primary/15 border-primary absolute h-full border-x-2" />
    </SliderTrack>
    <SliderThumb
      v-for="(name, index) in [startLabel, endLabel]"
      :key="index"
      :aria-label="name"
      :aria-valuetext="spokenAudioTime(region[index]!)"
      class="bg-primary ring-ring/50 pointer-events-auto relative block h-6 w-2.5 cursor-ew-resize rounded-sm shadow-sm outline-none after:absolute after:-inset-x-2 after:-inset-y-1 pointer-coarse:after:-inset-x-3.5 pointer-coarse:after:-inset-y-2.5 focus-visible:ring-3 pointer-coarse:w-4"
    />
  </SliderRoot>
</template>
