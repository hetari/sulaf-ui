<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectAngleSliderContext } from "./context";
import { getPoint } from "./geometry";
import type { AngleSliderThumbProps } from "./types";

const props = withDefaults(defineProps<AngleSliderThumbProps>(), { index: 0, as: "span" });
const forwarded = reactiveOmit(props, "class", "index");
const {
  props: root,
  values,
  drawnValues,
  rtl,
  getAngle,
  getLimits,
  onThumbKeydown,
} = injectAngleSliderContext();

const value = computed(() => values.value[props.index]);
const limits = computed(() => getLimits(props.index));

const label = computed(() => {
  const count = values.value.length;
  if (count > 2) return `Angle ${props.index + 1} of ${count}`;
  if (count === 2) return props.index ? "End angle" : "Start angle";
  return "Angle";
});

const style = computed(() => {
  const angle = getAngle(drawnValues.value[props.index] ?? root.min);
  const { x, y } = getPoint(root.size, angle, rtl.value);
  return { left: 0, top: 0, transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` };
});
</script>

<template>
  <Primitive
    v-bind="forwarded"
    role="slider"
    data-slot="angle-slider-thumb"
    :data-thumb-index="index"
    :data-disabled="root.disabled ? '' : undefined"
    :tabindex="root.disabled ? undefined : 0"
    :aria-label="label"
    :aria-valuemin="limits[0]"
    :aria-valuemax="limits[1]"
    :aria-valuenow="value"
    :aria-disabled="root.disabled || undefined"
    :class="
      cn(
        'absolute block size-4 rounded-full border border-primary bg-background shadow-sm',
        'ring-ring/50 after:absolute after:-inset-3.5',
        'hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden data-disabled:pointer-events-none',
        'motion-safe:transition-shadow motion-safe:duration-150 motion-safe:ease-out focus-visible:transition-none',
        props.class,
      )
    "
    :style="style"
    @keydown="onThumbKeydown($event, index)"
  >
    <slot />
  </Primitive>
</template>
