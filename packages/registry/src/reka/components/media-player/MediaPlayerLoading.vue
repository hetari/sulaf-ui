<script setup lang="ts">
import { Loader2 } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useTimeoutFn } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed, shallowRef, watch } from "vue";

import { injectMediaPlayerContext } from "./context";
import type { MediaPlayerOverlayProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerOverlayProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const player = injectMediaPlayerContext();

// A quick wait shows nothing, and a shown spinner stays long enough to be seen.
const waiting = computed(() => player.waiting.value);
const shown = shallowRef(false);
let shownAt = 0;
const { start, stop } = useTimeoutFn(
  () => {
    shown.value = waiting.value;
    shownAt = Date.now();
  },
  // Paused media shows the big play button here, so the spinner leaves at once.
  () => {
    if (waiting.value) return 300;
    return player.paused.value ? 0 : Math.max(0, shownAt + 500 - Date.now());
  },
  { immediate: false },
);
watch(
  waiting,
  (value) => {
    stop();
    if (value !== shown.value) start();
  },
  { immediate: true },
);
</script>

<template>
  <Transition
    :css="!player.disableAnimation.value"
    enter-active-class="transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
    enter-from-class="opacity-0 motion-safe:scale-90"
    leave-active-class="transition-[opacity,scale] duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]"
    leave-to-class="opacity-0 motion-safe:scale-90"
  >
    <Primitive
      v-if="shown && !player.error.value"
      v-bind="forwarded"
      role="status"
      aria-label="Loading"
      data-slot="media-player-loading"
      :class="
        cn(
          'pointer-events-none absolute inset-0 z-[5] flex items-center justify-center',
          props.class,
        )
      "
    >
      <slot>
        <span class="bg-background/75 rounded-full p-3 backdrop-blur-md">
          <Loader2
            :class="
              cn(
                'size-6',
                !player.disableAnimation.value &&
                  'motion-safe:animate-spin motion-reduce:animate-pulse',
              )
            "
          />
        </span>
      </slot>
    </Primitive>
  </Transition>
</template>
