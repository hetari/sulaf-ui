<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { SliderRoot, SliderThumb, SliderTrack, useForwardPropsEmits } from "reka-ui";
import { computed } from "vue";

import AudioPlayerHover from "./AudioPlayerHover.vue";
import { injectAudioPlayerContext } from "./context";
import { seekValueText } from "./format";
import type { AudioPlayerSeekEmits, AudioPlayerSeekProps } from "./types";
import { useSeekSlider } from "./useSeekSlider";

const props = withDefaults(defineProps<AudioPlayerSeekProps>(), { label: "Seek", step: 1 });
const emit = defineEmits<AudioPlayerSeekEmits>();
const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "label", "disabled"), emit);
const player = injectAudioPlayerContext();

// A jump glides, and a drag seeks when you let go.
const { value, hover, onPointerDown, onPointerMove, onPointerLeave, onUpdate } =
  useSeekSlider(player);
const fraction = computed(() =>
  player.duration.value ? Math.min(value.value / player.duration.value, 1) : 0,
);
const valueText = computed(() =>
  seekValueText(value.value, player.duration.value, player.markers.value),
);
</script>

<template>
  <!-- Time runs from the left in every language, as on media controls. -->
  <SliderRoot
    v-bind="forwarded"
    dir="ltr"
    :model-value="[value]"
    :max="player.duration.value || 1"
    :disabled="disabled || !player.duration.value"
    data-slot="audio-player-seek"
    :class="
      cn(
        'group/seek relative flex h-5 w-full cursor-pointer touch-none items-center select-none data-[disabled]:cursor-default data-[disabled]:opacity-50 pointer-coarse:h-11',
        props.class,
      )
    "
    @update:model-value="onUpdate"
    @pointerdown.capture="onPointerDown"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <!-- Height is animated, since a scale would squash the rounded ends. -->
    <SliderTrack
      :class="
        cn(
          'bg-foreground/15 relative h-1 grow overflow-hidden rounded-full group-focus-within/seek:h-1.5 group-hover/seek:h-1.5',
          !player.disableAnimation.value &&
            'motion-safe:transition-[height] motion-safe:duration-160',
        )
      "
    >
      <span
        v-if="hover !== null"
        aria-hidden="true"
        class="bg-foreground/15 absolute inset-0 origin-left"
        :style="{ transform: `scaleX(${hover})` }"
      />
      <span
        class="bg-primary absolute inset-0 origin-left"
        :style="{ transform: `scaleX(${fraction})` }"
      />
      <span
        v-for="item in player.markers.value.filter((m) => m.start > 0)"
        :key="item.start"
        aria-hidden="true"
        class="bg-background absolute inset-y-0 w-0.75 -translate-x-1/2"
        :style="{ left: `${(item.start / (player.duration.value || 1)) * 100}%` }"
      />
    </SliderTrack>
    <SliderThumb
      :aria-label="label"
      :aria-valuenow="Math.floor(value)"
      :aria-valuetext="valueText"
      class="bg-primary ring-ring/50 block size-3.5 rounded-full shadow-sm outline-none hover:ring-4 focus-visible:ring-4"
    />
    <AudioPlayerHover :fraction="hover" />
  </SliderRoot>
</template>
