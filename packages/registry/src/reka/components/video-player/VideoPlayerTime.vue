<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext } from "./context";
import { formatTime } from "./format";
import type { VideoPlayerTimeProps } from "./types";

const props = withDefaults(defineProps<VideoPlayerTimeProps>(), {
  as: "span",
  mode: "elapsed",
});

const forwarded = useForwardProps(reactiveOmit(props, "class", "mode"));
const player = injectVideoPlayerContext();

defineSlots<{
  /** Replaces the text. Times are in seconds. */
  default?: (props: { currentTime: number; duration: number }) => unknown;
}>();

const current = computed(() =>
  props.mode === "remaining"
    ? `-${formatTime(player.duration.value - player.currentTime.value)}`
    : formatTime(player.currentTime.value),
);
</script>

<template>
  <Primitive
    v-if="player.duration.value !== Number.POSITIVE_INFINITY"
    v-bind="forwarded"
    data-slot="video-player-time"
    :class="cn('text-muted-foreground px-1 text-sm whitespace-nowrap tabular-nums', props.class)"
  >
    <slot :current-time="player.currentTime.value" :duration="player.duration.value">
      {{ current }} / {{ formatTime(player.duration.value) }}
    </slot>
  </Primitive>
</template>
