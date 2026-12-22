<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { Marquee } from "../marquee";
import type { Marquee3DProps } from "./types";

const props = withDefaults(defineProps<Marquee3DProps>(), {
  as: "div",
  columns: 4,
  speed: 30,
  gap: 16,
  dim: 60,
});
defineSlots<{
  /** What the section says, set over the images. */
  default?: () => unknown;
}>();

// A column with no images of its own, when there are fewer images than columns, borrows one.
const stacks = computed(() =>
  Array.from({ length: props.images.length ? props.columns : 0 }, (_, column) => {
    const own = props.images.filter((_src, index) => index % props.columns === column);
    return own.length ? own : [props.images[column % props.images.length]!];
  }),
);
</script>

<template>
  <Primitive
    :as="props.as"
    data-slot="marquee-3d"
    :class="
      cn('relative isolate flex min-h-96 items-center justify-center overflow-hidden', props.class)
    "
  >
    <div
      aria-hidden="true"
      inert
      data-slot="marquee-3d-backdrop"
      class="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden [container-type:size] perspective-[1200px]"
    >
      <div
        data-slot="marquee-3d-plane"
        class="flex size-[170cqmax] shrink-0 transform-[rotateX(45deg)_rotateZ(-30deg)]"
        :style="{ gap: `${props.gap}px` }"
      >
        <Marquee
          v-for="(stack, column) in stacks"
          :key="column"
          orientation="vertical"
          :reverse="column % 2 === 1"
          :speed="props.speed"
          :gap="props.gap"
          :paused="props.paused"
          :disable-animation="props.disableAnimation"
          class="h-full min-w-0 flex-1"
        >
          <img
            v-for="(src, index) in stack"
            :key="index"
            :src="src"
            alt=""
            decoding="async"
            draggable="false"
            class="aspect-4/3 w-full rounded-xl bg-muted object-cover"
          />
        </Marquee>
      </div>
      <div
        data-slot="marquee-3d-scrim"
        class="absolute inset-0 bg-background"
        :style="{ opacity: props.dim / 100 }"
      />
    </div>

    <slot />
  </Primitive>
</template>
