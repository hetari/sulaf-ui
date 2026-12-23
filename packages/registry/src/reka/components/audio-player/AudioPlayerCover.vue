<script setup lang="ts">
import { AudioLinesIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";

import { injectAudioPlayerContext } from "./context";
import type { AudioPlayerCoverProps } from "./types";

const props = withDefaults(defineProps<AudioPlayerCoverProps>(), { alt: "" });
const player = injectAudioPlayerContext();
</script>

<template>
  <span
    data-slot="audio-player-cover"
    :class="
      cn(
        'ring-foreground/10 bg-muted text-muted-foreground inline-grid size-14 shrink-0 place-items-center rounded-xl ring-1',
        props.class,
      )
    "
  >
    <img
      v-if="src ?? player.cover.value"
      :src="src ?? player.cover.value"
      :alt="alt"
      class="size-full rounded-[inherit] object-cover"
    />
    <AudioLinesIcon v-else class="size-5" aria-hidden="true" />
  </span>
</template>
