<script setup lang="ts">
import { AlertCircle } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerOverlayProps } from "./types";

const props = withDefaults(defineProps<VideoPlayerOverlayProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const player = injectVideoPlayerContext();

defineSlots<{
  /** Replaces the message and the retry button. */
  default?: (props: { error: { code: number; message: string }; retry: () => void }) => unknown;
}>();

// Browser error messages are written for developers, so the codes get their own words.
const message = computed(() => {
  const code = player.error.value?.code;
  if (code === 3 || code === 4) return "Your browser can’t play this file. Try another browser.";
  return "Couldn’t load the video. Check your connection and try again.";
});

// The overlay goes away with the focus in it, so the player takes the focus.
function onRetry() {
  player.container.value?.focus({ preventScroll: true });
  player.retry();
}
</script>

<template>
  <Transition
    :css="!player.disableAnimation.value"
    enter-active-class="transition-opacity duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
    enter-from-class="opacity-0"
    leave-active-class="pointer-events-none transition-opacity duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]"
    leave-to-class="opacity-0"
  >
    <Primitive
      v-if="player.error.value"
      v-bind="forwarded"
      role="alert"
      data-slot="video-player-error"
      :class="
        cn(
          'bg-background/75 absolute inset-0 z-[5] flex flex-col items-center justify-center gap-2 p-3 text-center backdrop-blur-sm',
          props.class,
        )
      "
    >
      <slot :error="player.error.value" :retry="player.retry">
        <AlertCircle class="text-destructive size-6" />
        <p class="text-sm">{{ message }}</p>
        <p class="text-muted-foreground text-xs">Error {{ player.error.value.code }}</p>
        <Button variant="outline" size="sm" class="pointer-coarse:h-11" @click="onRetry"
          >Try again</Button
        >
      </slot>
    </Primitive>
  </Transition>
</template>
