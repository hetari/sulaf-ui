<script setup lang="ts">
import { PlayIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";

import { injectMediaPlayerContext } from "./context";
import type { MediaPlayerBigPlayProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerBigPlayProps>(), { label: "Play" });
const player = injectMediaPlayerContext();
</script>

<template>
  <!-- A large button in the middle, shown until the media plays. -->
  <div
    v-if="player.paused.value && !player.waiting.value && !player.error.value"
    data-slot="media-player-big-play"
    class="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center"
  >
    <Button
      type="button"
      variant="secondary"
      size="icon-lg"
      :aria-label="props.label"
      :class="
        cn(
          'bg-background/75 pointer-events-auto size-16 rounded-full backdrop-blur-md [&_svg]:size-7',
          'group-data-[variant=minimal]/player:size-12 group-data-[variant=minimal]/player:[&_svg]:size-5',
          props.class,
        )
      "
      @click.stop="player.togglePlay()"
    >
      <PlayIcon class="fill-current" />
    </Button>
  </div>
</template>
