<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectMediaPlayerContext } from "./context";
import { formatTime } from "./format";
import type { MediaPlayerTimeProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerTimeProps>(), {
  as: "span",
  mode: "elapsed",
});

const forwarded = useForwardProps(reactiveOmit(props, "class", "mode"));
const player = injectMediaPlayerContext();

const current = computed(() =>
  props.mode === "remaining"
    ? `-${formatTime(player.duration.value - player.currentTime.value)}`
    : formatTime(player.currentTime.value),
);
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="media-player-time"
    :class="cn('text-muted-foreground px-1 text-sm whitespace-nowrap tabular-nums', props.class)"
  >
    <slot :current-time="player.currentTime.value" :duration="player.duration.value">
      {{ current }} / {{ formatTime(player.duration.value) }}
    </slot>
  </Primitive>
</template>
