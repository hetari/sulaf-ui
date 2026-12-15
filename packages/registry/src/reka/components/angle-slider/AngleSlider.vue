<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive, useDirection } from "reka-ui";
import { computed, toRef } from "vue";

import { provideAngleSliderContext } from "./context";
import { PADDING, getClosestIndex, getValueAtPoint } from "./geometry";
import type { AngleSliderEmits, AngleSliderProps } from "./types";
import { useAngleSlider } from "./useAngleSlider";

const props = withDefaults(defineProps<AngleSliderProps>(), {
  defaultValue: undefined,
  min: 0,
  max: 100,
  step: 1,
  minStepsBetweenThumbs: 0,
  size: 60,
  thickness: 8,
  startAngle: -90,
  endAngle: 270,
  dir: undefined,
  name: undefined,
  form: undefined,
});
const emit = defineEmits<Pick<AngleSliderEmits, "valueCommit">>();

const model = defineModel<number[]>();

const direction = useDirection(toRef(props, "dir"));
const rtl = computed(() => direction.value === "rtl");

const { values, thumbs, updateValue, onThumbKeydown } = useAngleSlider(
  props,
  model,
  (next) => emit("valueCommit", next),
  rtl,
);

provideAngleSliderContext({
  values,
  min: toRef(props, "min"),
  max: toRef(props, "max"),
  size: toRef(props, "size"),
  thickness: toRef(props, "thickness"),
  startAngle: toRef(props, "startAngle"),
  endAngle: toRef(props, "endAngle"),
  disabled: toRef(props, "disabled"),
  inverted: toRef(props, "inverted"),
  rtl,
  thumbs,
  onThumbKeydown,
});

let drag: { pointerId: number; index: number; start: string } | undefined;

function getPointerValue(event: PointerEvent) {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  return getValueAtPoint(
    event.clientX - rect.left - rect.width / 2,
    event.clientY - rect.top - rect.height / 2,
    { ...props, rtl: rtl.value },
  );
}

function onPointerdown(event: PointerEvent) {
  // A second pointer cannot take over a drag.
  if (props.disabled || event.button !== 0 || drag) return;
  event.preventDefault();

  const start = String(values.value);
  const hit = [...thumbs].find(([, thumb]) => thumb.contains(event.target as Node));
  let index = hit?.[0];
  // A press on a thumb only grabs it. A press elsewhere moves the closest thumb there.
  if (index === undefined) {
    const value = getPointerValue(event);
    index = updateValue(value, getClosestIndex(values.value, value));
  }

  drag = { pointerId: event.pointerId, index, start };
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  thumbs.get(index)?.focus();
}

function onPointermove(event: PointerEvent) {
  if (drag?.pointerId !== event.pointerId) return;
  drag.index = updateValue(getPointerValue(event), drag.index);
}

// Fires after `pointerup` and `pointercancel`.
function onLostpointercapture(event: PointerEvent) {
  if (drag?.pointerId !== event.pointerId) return;
  if (drag.start !== String(values.value)) emit("valueCommit", values.value);
  drag = undefined;
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :dir="direction"
    data-slot="angle-slider"
    :data-disabled="disabled ? '' : undefined"
    :class="cn('relative shrink-0 touch-none select-none data-disabled:opacity-50', props.class)"
    :style="{ width: `${(size + PADDING) * 2}px`, height: `${(size + PADDING) * 2}px` }"
    @pointerdown="onPointerdown"
    @pointermove="onPointermove"
    @lostpointercapture="onLostpointercapture"
  >
    <slot :model-value="values" />
    <template v-if="name">
      <input
        v-for="(value, i) in values"
        :key="i"
        type="hidden"
        :name="values.length > 1 ? `${name}[]` : name"
        :form="form"
        :value="value"
        :disabled="disabled"
      />
    </template>
  </Primitive>
</template>
