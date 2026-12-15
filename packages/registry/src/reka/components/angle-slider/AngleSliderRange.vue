<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { injectAngleSliderContext } from "./context";
import { getArcPath, getPosition, getSweep } from "./geometry";
import type { AngleSliderRangeProps } from "./types";

const props = defineProps<AngleSliderRangeProps>();
const { values, min, max, size, startAngle, endAngle, inverted, disabled, rtl } =
  injectAngleSliderContext();

const path = computed(() => {
  if (!values.value.length) return "";
  // One thumb fills from `min`. Several fill from the first to the last.
  const ends = [values.value.length > 1 ? values.value[0]! : min.value, values.value.at(-1)!];
  const sweep = getSweep(startAngle.value, endAngle.value);
  const [from, to] = ends
    .map((value) => getPosition(value, min.value, max.value, inverted.value))
    .sort((a, b) => a - b)
    .map((position) => startAngle.value + position * sweep);
  return getArcPath(size.value, from!, to!, rtl.value);
});
</script>

<template>
  <path
    v-if="path"
    data-slot="angle-slider-range"
    :data-disabled="disabled ? '' : undefined"
    :d="path"
    :class="cn('stroke-primary', props.class)"
  />
</template>
