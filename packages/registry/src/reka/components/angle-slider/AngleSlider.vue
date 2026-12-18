<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { provideAngleSliderContext } from "./context";
import { PADDING } from "./geometry";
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

const {
  values,
  drawnValues,
  direction,
  rtl,
  getAngle,
  getLimits,
  onThumbKeydown,
  onPointerdown,
  onPointermove,
  onLostpointercapture,
} = useAngleSlider(props, model, (next) => emit("valueCommit", next));

provideAngleSliderContext({
  props,
  values,
  drawnValues,
  rtl,
  getAngle,
  getLimits,
  onThumbKeydown,
});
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
