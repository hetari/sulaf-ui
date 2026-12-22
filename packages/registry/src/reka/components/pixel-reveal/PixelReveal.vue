<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, usePreferredReducedMotion, useTimeoutFn } from "@vueuse/core";
import { useForwardProps } from "reka-ui";
import { computed, ref, shallowRef, watch } from "vue";

import { Swap } from "../swap";
import type { PixelRevealEmits, PixelRevealProps, PixelRevealSlots } from "./types";

const props = withDefaults(defineProps<PixelRevealProps>(), {
  defaultSwapped: false,
  activationMode: "hover",
  columns: 7,
  rows: 7,
  color: "var(--primary)",
  duration: 400,
  disableAnimation: false,
});
defineEmits<PixelRevealEmits>();
defineSlots<PixelRevealSlots>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "swapped",
    "defaultSwapped",
    "columns",
    "rows",
    "color",
    "duration",
    "disableAnimation",
    "class",
  ),
);

// `default: undefined` stops Vue from turning an absent `swapped` into `false`.
const model = defineModel<boolean | undefined>("swapped", { default: undefined });
const swapped = computed({
  get: () => model.value ?? props.defaultSwapped,
  set: (value) => (model.value = value),
});

const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !props.disableAnimation && reducedMotion.value !== "reduce");

/** How long the content stays fully covered, so the change under it is never seen. */
const HOLD = 80;
const clearDuration = computed(() => props.duration * 0.85);
const count = computed(() => props.columns * props.rows);

/** The side on screen. It follows `swapped` only when the squares hide the change. */
const shown = shallowRef(swapped.value);
const covered = shallowRef(false);
const delays = ref<number[]>([]);

// A new order for each pass. Even steps in a shuffled order keep the pace steady.
function scatter(duration: number) {
  const step = duration / Math.max(count.value - 1, 1);
  const order = Array.from({ length: count.value }, (_, index) => Math.round(index * step));
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  delays.value = order;
}

function clear() {
  scatter(clearDuration.value);
  covered.value = false;
}

const { start, stop } = useTimeoutFn(
  () => {
    shown.value = swapped.value;
    clear();
  },
  () => props.duration + HOLD,
  { immediate: false },
);

watch([swapped, animated], ([next]) => {
  if (!animated.value) {
    stop();
    covered.value = false;
    shown.value = next;
  } else if (next === shown.value) {
    // Turned back before the change: clear the squares that are already there.
    if (covered.value) {
      stop();
      clear();
    }
  } else if (!covered.value) {
    scatter(props.duration);
    covered.value = true;
    start();
  }
});
</script>

<template>
  <Swap
    v-bind="forwarded"
    v-model:swapped="swapped"
    disable-animation
    data-slot="pixel-reveal"
    :class="
      cn(
        'grid items-stretch justify-stretch overflow-hidden rounded-xl bg-muted *:[grid-area:1/1] focus-visible:outline-hidden',
        props.class,
      )
    "
  >
    <div
      v-for="side in [false, true]"
      :key="String(side)"
      :data-slot="side ? 'pixel-reveal-after' : 'pixel-reveal-before'"
      :aria-hidden="shown !== side || undefined"
      :inert="shown !== side"
      :class="
        cn(
          'size-full',
          shown !== side && 'opacity-0',
          // With reduced motion there are no squares, only a short fade.
          !disableAnimation && 'motion-reduce:transition-opacity motion-reduce:duration-200',
        )
      "
    >
      <slot v-if="!side" />
      <slot v-else name="reveal" />
    </div>
    <div
      v-if="!disableAnimation"
      aria-hidden="true"
      data-slot="pixel-reveal-pixels"
      :data-covered="covered ? '' : undefined"
      class="group/pixels pointer-events-none z-1 grid size-full motion-reduce:hidden"
      :style="{
        '--pixel-color': color,
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
      }"
    >
      <!-- The thin shadow closes the hairline that rounding can leave between two squares. -->
      <span
        v-for="index in count"
        :key="index"
        class="bg-(--pixel-color) opacity-0 shadow-[0_0_0_0.5px_var(--pixel-color)] transition-opacity duration-0 group-data-covered/pixels:opacity-100"
        :style="{ transitionDelay: `${delays[index - 1] ?? 0}ms` }"
      />
    </div>
  </Swap>
</template>
