<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectAudioPlayerContext } from "./context";
import { formatAudioTime } from "./format";
import type { AudioPlayerTimeProps } from "./types";

const props = withDefaults(defineProps<AudioPlayerTimeProps>(), { as: "span", mode: "both" });
const player = injectAudioPlayerContext();

const text = computed(() => {
  const now = player.currentTime.value;
  const end = player.duration.value;
  if (props.mode === "elapsed") return formatAudioTime(now);
  if (props.mode === "remaining") return `−${formatAudioTime(Math.ceil(end - now))}`;
  if (props.mode === "duration") return formatAudioTime(end);
  return `${formatAudioTime(now)} / ${formatAudioTime(end)}`;
});
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    dir="ltr"
    data-slot="audio-player-time"
    :class="cn('text-muted-foreground text-sm whitespace-nowrap tabular-nums', props.class)"
  >
    {{ text }}
  </Primitive>
</template>
