<script setup lang="ts">
import { PauseIcon, PlayIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useTimeoutFn } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed, shallowRef, watch } from "vue";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerNotice, VideoPlayerOverlayProps } from "./types";

const props = withDefaults(defineProps<VideoPlayerOverlayProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const player = injectVideoPlayerContext();

const shown = shallowRef<VideoPlayerNotice | null>(null);
// Each notice gets a new key, so its animation starts again.
const count = shallowRef(0);
const { start, stop } = useTimeoutFn(() => (shown.value = null), 650, { immediate: false });

watch(player.notice, (next) => {
  if (!next) return;
  stop();
  const last = shown.value;
  // Presses on the same side add up.
  shown.value =
    next.type === "seek" && last?.type === "seek" && last.seconds * next.seconds > 0
      ? { type: "seek", seconds: last.seconds + next.seconds }
      : next;
  count.value++;
  start();
});

// The button and slider names already say play, pause and seek.
const announcement = computed(() => (shown.value?.type === "pill" ? shown.value.text : ""));
const motion = computed(() => !player.disableAnimation.value);
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="video-player-feedback"
    :class="cn('pointer-events-none absolute inset-0 z-[6]', props.class)"
  >
    <span class="sr-only" aria-live="polite">{{ announcement }}</span>
    <Transition
      :css="motion"
      enter-active-class="transition-opacity duration-120 ease-[cubic-bezier(0.16,1,0.3,1)]"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-100 ease-[cubic-bezier(0.16,1,0.3,1)]"
      leave-to-class="opacity-0"
    >
      <div v-if="shown" aria-hidden="true" class="absolute inset-0">
        <span
          v-if="shown.type === 'pulse'"
          :key="count"
          :class="
            cn(
              'bg-background/75 ring-foreground/10 absolute rounded-full ring-1 backdrop-blur-md',
              'inset-0 m-auto flex size-18 items-center justify-center',
              motion &&
                'motion-safe:animate-in motion-safe:zoom-in-80 motion-safe:duration-400 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
            )
          "
        >
          <PlayIcon v-if="!shown.paused" class="size-7 fill-current" />
          <PauseIcon v-else class="size-7 fill-current" />
        </span>
        <span
          v-else-if="shown.type === 'seek'"
          :class="
            cn(
              'bg-background/75 ring-foreground/10 absolute rounded-full ring-1 backdrop-blur-md',
              'top-1/2 -translate-y-1/2 px-4 py-3 text-sm font-medium tabular-nums',
              shown.seconds < 0 ? 'left-6' : 'right-6', // rtl-ok: the side that was tapped
            )
          "
        >
          {{ shown.seconds < 0 ? "−" : "+" }}{{ Math.abs(shown.seconds) }} seconds
        </span>
        <span
          v-else
          :class="
            cn(
              'bg-background/75 ring-foreground/10 absolute rounded-full ring-1 backdrop-blur-md',
              'inset-x-0 top-3 mx-auto w-fit px-3 py-1.5 text-sm font-medium tabular-nums',
            )
          "
        >
          {{ shown.text }}
        </span>
      </div>
    </Transition>
  </Primitive>
</template>
