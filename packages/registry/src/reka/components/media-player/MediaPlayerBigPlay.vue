<script setup lang="ts">
import { PlayIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { injectMediaPlayerContext } from "./context";
import type { MediaPlayerBigPlayProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerBigPlayProps>(), { label: "Play" });
const player = injectMediaPlayerContext();

const visible = computed(() => player.paused.value && !player.waiting.value && !player.error.value);

// The button hides with the focus on it, so the player takes the focus and keeps its keys.
function onClick(event: MouseEvent) {
  if (document.activeElement === event.currentTarget) {
    player.container.value?.focus({ preventScroll: true });
  }
  player.togglePlay();
}
</script>

<template>
  <!-- A large button in the middle, shown until the media plays. -->
  <div
    data-slot="media-player-big-play"
    class="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center"
  >
    <!-- The button itself fades: opacity on a parent would turn its backdrop blur off. -->
    <!-- `v-show` keeps the element, so a fast pause turns the exit around. -->
    <Transition
      :css="!player.disableAnimation.value"
      enter-active-class="transition-[opacity,scale]! duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
      enter-from-class="opacity-0 motion-safe:scale-90"
      leave-active-class="transition-[opacity,scale]! duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]"
      leave-to-class="opacity-0 motion-safe:scale-90"
    >
      <Button
        v-show="visible"
        type="button"
        variant="secondary"
        size="icon-lg"
        :inert="!visible"
        :aria-label="props.label"
        :class="
          cn(
            'bg-background/75 pointer-events-auto size-16 rounded-full backdrop-blur-md [&_svg]:size-7',
            'group-data-[variant=minimal]/player:size-12 group-data-[variant=minimal]/player:[&_svg]:size-5',
            props.class,
          )
        "
        @click.stop="onClick"
      >
        <PlayIcon class="fill-current" />
      </Button>
    </Transition>
  </div>
</template>
