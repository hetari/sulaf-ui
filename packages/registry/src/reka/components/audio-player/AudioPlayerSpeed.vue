<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@sulaf/ui/components/ui/select";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, watchImmediate } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { injectAudioPlayerContext } from "./context";
import { AUDIO_SPEEDS } from "./format";
import type { AudioPlayerSpeedEmits, AudioPlayerSpeedProps } from "./types";

const props = withDefaults(defineProps<AudioPlayerSpeedProps>(), {
  speeds: () => AUDIO_SPEEDS,
  label: "Playback speed",
});
const emit = defineEmits<AudioPlayerSpeedEmits>();
const player = injectAudioPlayerContext();
const forwarded = useForwardProps(reactiveOmit(props, "class", "label", "speeds"));

// The keys step through the same list.
watchImmediate(
  () => props.speeds,
  (speeds) => (player.speeds.value = [...speeds].sort((a, b) => a - b)),
);
</script>

<template>
  <Select
    v-bind="forwarded"
    :model-value="String(player.rate.value)"
    @update:open="(open) => emit('update:open', open)"
    @update:model-value="(value) => player.setRate(Number(value))"
  >
    <SelectTrigger
      size="sm"
      :aria-label="`${label}, ${player.rate.value}×`"
      aria-keyshortcuts="< >"
      data-slot="audio-player-speed"
      :class="cn('w-20 shrink-0 tabular-nums pointer-coarse:data-[size=sm]:h-11', props.class)"
    >
      <SelectValue />
    </SelectTrigger>
    <!-- Above the button, so the list never covers the seek bar. -->
    <SelectContent
      side="top"
      align="end"
      :aria-label="label"
      :class="
        player.disableAnimation.value
          ? 'animate-none!'
          : 'motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-enter-translate-y:0]! motion-reduce:[--tw-exit-scale:1]!'
      "
    >
      <SelectItem v-for="speed in speeds" :key="speed" :value="String(speed)" class="tabular-nums">
        {{ speed }}×
      </SelectItem>
    </SelectContent>
  </Select>
</template>
