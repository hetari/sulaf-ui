<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerControlsProps } from "./types";

const props = withDefaults(defineProps<VideoPlayerControlsProps>(), {
  as: "div",
  autoHide: true,
});

const forwarded = useForwardProps(reactiveOmit(props, "class", "autoHide"));
const player = injectVideoPlayerContext();

defineSlots<{
  /** The controls, in the order you want them. */
  default?: () => unknown;
}>();

const visible = computed(() => !props.autoHide || player.controlsVisible.value);
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="video-player-controls"
    :data-visible="visible ? '' : undefined"
    :class="
      cn(
        '@container/controls text-foreground absolute z-10 flex flex-col gap-2',
        // default: a floating frosted bar
        'inset-x-3 bottom-3 rounded-xl bg-background/75 p-2 ring-1 ring-foreground/10 backdrop-blur-md',
        // neutral: a flat bar along the bottom edge
        'group-data-[variant=neutral]/player:inset-x-0 group-data-[variant=neutral]/player:bottom-0 group-data-[variant=neutral]/player:rounded-none group-data-[variant=neutral]/player:bg-linear-to-t group-data-[variant=neutral]/player:from-background/90 group-data-[variant=neutral]/player:to-transparent group-data-[variant=neutral]/player:px-3 group-data-[variant=neutral]/player:pt-10 group-data-[variant=neutral]/player:pb-2 group-data-[variant=neutral]/player:backdrop-blur-none group-data-[variant=neutral]/player:ring-0',
        // minimal: no box, only a soft fade behind the controls
        'group-data-[variant=minimal]/player:inset-x-0 group-data-[variant=minimal]/player:bottom-0 group-data-[variant=minimal]/player:gap-0 group-data-[variant=minimal]/player:rounded-none group-data-[variant=minimal]/player:bg-linear-to-t group-data-[variant=minimal]/player:from-background/60 group-data-[variant=minimal]/player:to-transparent group-data-[variant=minimal]/player:px-2 group-data-[variant=minimal]/player:pt-8 group-data-[variant=minimal]/player:pb-1 group-data-[variant=minimal]/player:backdrop-blur-none group-data-[variant=minimal]/player:ring-0',
        // The idle fade is slow on purpose: nobody asked for it, so it must not catch the eye.
        !player.disableAnimation.value &&
          'duration-160 ease-[cubic-bezier(0.16,1,0.3,1)] not-data-[visible]:duration-320 not-data-[visible]:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[opacity,translate] motion-reduce:transition-opacity',
        // Hidden controls stay in the tab order, and show again for keyboard focus. A clicked button does
        // not keep them up.
        'not-data-[visible]:pointer-events-none not-data-[visible]:opacity-0',
        'has-focus-visible:pointer-events-auto has-focus-visible:opacity-100',
        !player.disableAnimation.value &&
          'motion-safe:not-data-[visible]:not-has-focus-visible:translate-y-2',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
