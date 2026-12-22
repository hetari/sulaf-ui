<script setup lang="ts">
import { PlayIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerBigPlayProps } from "./types";

// Attributes and listeners belong on the button, not on the layer around it.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<VideoPlayerBigPlayProps>(), { label: "Play" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "label", "variant", "size"));
const player = injectVideoPlayerContext();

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
    data-slot="video-player-big-play"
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
        v-bind="{ ...$attrs, ...forwarded }"
        type="button"
        :variant="props.variant ?? 'secondary'"
        :size="props.size ?? 'icon-lg'"
        :inert="!visible"
        :aria-label="props.label"
        :class="
          cn(
            'bg-background/75 ring-foreground/10 pointer-events-auto size-16 rounded-full ring-1 backdrop-blur-md [&_svg]:size-7',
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
