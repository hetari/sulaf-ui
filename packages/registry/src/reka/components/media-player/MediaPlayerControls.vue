<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectMediaPlayerContext } from "./context";
import type { MediaPlayerControlsProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerControlsProps>(), {
  as: "div",
  autoHide: true,
});

const forwarded = useForwardProps(reactiveOmit(props, "class", "autoHide"));
const player = injectMediaPlayerContext();

const visible = computed(() => !props.autoHide || player.controlsVisible.value);
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="media-player-controls"
    :data-visible="visible ? '' : undefined"
    :class="
      cn(
        'text-foreground absolute z-10 flex flex-col gap-2',
        // default: a floating frosted bar
        'inset-x-3 bottom-3 rounded-2xl bg-background/75 p-2 backdrop-blur-md',
        // neutral: a flat bar along the bottom edge
        'group-data-[variant=neutral]/player:inset-x-0 group-data-[variant=neutral]/player:bottom-0 group-data-[variant=neutral]/player:rounded-none group-data-[variant=neutral]/player:bg-linear-to-t group-data-[variant=neutral]/player:from-background/90 group-data-[variant=neutral]/player:to-transparent group-data-[variant=neutral]/player:px-3 group-data-[variant=neutral]/player:pt-10 group-data-[variant=neutral]/player:pb-2 group-data-[variant=neutral]/player:backdrop-blur-none',
        // minimal: no box, only a soft fade behind the controls
        'group-data-[variant=minimal]/player:inset-x-0 group-data-[variant=minimal]/player:bottom-0 group-data-[variant=minimal]/player:gap-0 group-data-[variant=minimal]/player:rounded-none group-data-[variant=minimal]/player:bg-linear-to-t group-data-[variant=minimal]/player:from-background/60 group-data-[variant=minimal]/player:to-transparent group-data-[variant=minimal]/player:px-2 group-data-[variant=minimal]/player:pt-8 group-data-[variant=minimal]/player:pb-1 group-data-[variant=minimal]/player:backdrop-blur-none',
        !player.disableAnimation.value &&
          'duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] not-data-[visible]:duration-150 motion-safe:transition-[opacity,translate] motion-reduce:transition-opacity',
        // Hidden controls stay in the tab order, and show again when focus enters.
        'not-data-[visible]:pointer-events-none not-data-[visible]:opacity-0',
        'focus-within:pointer-events-auto focus-within:opacity-100',
        !player.disableAnimation.value &&
          'motion-safe:not-data-[visible]:not-focus-within:translate-y-1',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
