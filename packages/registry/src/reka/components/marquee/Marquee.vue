<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { unrefElement, useElementHover, useElementSize, useFocusWithin } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed, useTemplateRef } from "vue";

import type { MarqueeProps } from "./types";
import { useMarqueePlayback } from "./useMarqueePlayback";

const props = withDefaults(defineProps<MarqueeProps>(), {
  as: "div",
  orientation: "horizontal",
  speed: 40,
  gap: 16,
});
defineSlots<{
  /** The items. Marquee repeats this slot, so keep it free of state. */
  default?: () => unknown;
}>();

const root = useTemplateRef("root");
const rootEl = computed(() => unrefElement(root) as HTMLElement | null | undefined);
const trackEl = computed(() => rootEl.value?.firstElementChild as HTMLElement | null | undefined);

const rootBox = useElementSize(rootEl);
const trackBox = useElementSize(trackEl);

const vertical = computed(() => props.orientation === "vertical");
const rootSize = computed(() => (vertical.value ? rootBox.height.value : rootBox.width.value));
const trackSize = computed(() => (vertical.value ? trackBox.height.value : trackBox.width.value));

// One lap is a copy plus one gap. Add copies until the root is full, plus one to move into.
const lap = computed(() => trackSize.value + props.gap);
const repeat = computed(() =>
  trackSize.value > 0 ? Math.max(2, Math.ceil(rootSize.value / lap.value) + 1) : 2,
);

const duration = computed(() =>
  trackSize.value > 0 && props.speed > 0 ? `${lap.value / props.speed}s` : undefined,
);

const style = computed(() => ({
  "--marquee-gap": `${props.gap}px`,
  "--marquee-duration": duration.value,
}));

const hovered = useElementHover(rootEl);
// Keyboard users stop the loop too, so a focused link does not move away.
const { focused } = useFocusWithin(rootEl);
const { slowing } = useMarqueePlayback({
  root: rootEl,
  stopped: () => props.paused || (props.pauseOnHover && (hovered.value || focused.value)),
  duration,
  repeat,
});
</script>

<template>
  <Primitive
    ref="root"
    :as="props.as"
    data-slot="marquee"
    :data-orientation="props.orientation"
    :data-reverse="props.reverse || undefined"
    :data-paused="props.paused || undefined"
    :data-slowing="slowing || undefined"
    :data-pause-on-hover="props.pauseOnHover || undefined"
    :data-fade="props.fade || undefined"
    :data-disable-animation="props.disableAnimation || undefined"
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
