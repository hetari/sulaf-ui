<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed, useTemplateRef } from "vue";

import type { MarqueeProps } from "./types";
import { useMarquee } from "./useMarquee";

const props = withDefaults(defineProps<MarqueeProps>(), {
  as: "div",
  orientation: "horizontal",
  speed: 40,
  gap: 16,
});

const root = useTemplateRef("root");

const { repeat } = useMarquee(root, {
  orientation: () => props.orientation,
  speed: () => props.speed,
  gap: () => props.gap,
  reverse: () => props.reverse,
  paused: () => props.paused,
  pauseOnHover: () => props.pauseOnHover,
});

const style = computed(() => ({ "--marquee-gap": `${props.gap}px` }));
</script>

<template>
  <Primitive
    ref="root"
    :as="props.as"
    data-slot="marquee"
    :data-orientation="props.orientation"
    :data-reverse="props.reverse || undefined"
    :data-paused="props.paused || undefined"
    :data-pause-on-hover="props.pauseOnHover || undefined"
    :data-fade="props.fade || undefined"
    :class="
      cn(
        'flex gap-(--marquee-gap) overflow-hidden data-[orientation=vertical]:flex-col',
        props.class,
      )
    "
    :style="style"
  >
    <div
      v-for="index in repeat"
      :key="index"
      data-slot="marquee-track"
      :aria-hidden="index > 1 || undefined"
      :inert="index > 1 || undefined"
      class="flex shrink-0 items-center gap-(--marquee-gap) in-data-[orientation=vertical]:flex-col"
    >
      <slot />
    </div>
  </Primitive>
</template>
