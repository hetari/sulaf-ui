<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, unrefElement } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed, watchEffect } from "vue";

import { injectAngleSliderContext } from "./context";
import { getPoint, getPosition, getSweep } from "./geometry";
import type { AngleSliderThumbProps } from "./types";

const props = withDefaults(defineProps<AngleSliderThumbProps>(), { index: 0, as: "span" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "index"));
const context = injectAngleSliderContext();
const { values, min, max, disabled } = context;

const { forwardRef, currentElement } = useForwardExpose();

watchEffect((onCleanup) => {
  const element = unrefElement(currentElement);
  const { index } = props;
  if (typeof HTMLElement === "undefined" || !(element instanceof HTMLElement)) return;
  context.thumbs.set(index, element);
  onCleanup(() => context.thumbs.delete(index));
});

const value = computed(() => values.value[props.index]);

const label = computed(() => {
  const count = values.value.length;
  if (count > 2) return `Angle ${props.index + 1} of ${count}`;
  if (count === 2) return props.index ? "End angle" : "Start angle";
  return "Angle";
});

const style = computed(() => {
  const sweep = getSweep(context.startAngle.value, context.endAngle.value);
  const position = getPosition(
    value.value ?? min.value,
    min.value,
    max.value,
    context.inverted.value,
  );
  const { x, y } = getPoint(
    context.size.value,
    context.startAngle.value + position * sweep,
    context.rtl.value,
  );
  return { left: `${x}px`, top: `${y}px`, transform: "translate(-50%, -50%)" };
});
</script>

<template>
  <Primitive
    v-bind="forwarded"
    :ref="forwardRef"
    role="slider"
    data-slot="angle-slider-thumb"
    :data-disabled="disabled ? '' : undefined"
    :tabindex="disabled ? undefined : 0"
    :aria-label="label"
    :aria-valuemin="min"
    :aria-valuemax="max"
    :aria-valuenow="value"
    :aria-disabled="disabled || undefined"
    :class="
      cn(
        'absolute block size-4 rounded-full border border-primary bg-background shadow-sm',
        'ring-ring/50 outline-none after:absolute after:-inset-3.5',
        'hover:ring-3 focus-visible:ring-3 data-disabled:pointer-events-none',
        props.class,
      )
    "
    :style="style"
    @keydown="context.onThumbKeydown($event, index)"
  >
    <slot />
  </Primitive>
</template>
