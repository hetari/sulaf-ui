<script setup lang="ts">
import { AlertCircle } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { injectMediaPlayerContext } from "./context";
import type { MediaPlayerOverlayProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerOverlayProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const player = injectMediaPlayerContext();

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
      data-slot="media-player-error"
      :class="
        cn(
          'bg-background/75 absolute inset-0 z-[5] flex flex-col items-center justify-center gap-3 p-6 text-center backdrop-blur-sm',
          props.class,
        )
      "
    >
      <slot :error="player.error.value" :retry="player.retry">
        <AlertCircle class="text-destructive size-8" />
        <p class="text-sm">{{ player.error.value.message || "This media cannot be played." }}</p>
        <Button variant="outline" size="sm" @click="onRetry">Try again</Button>
      </slot>
    </Primitive>
  </Transition>
</template>
