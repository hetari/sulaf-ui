<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { injectAngleSliderContext } from "./context";
import { getArcPath } from "./geometry";
import type { AngleSliderRangeProps } from "./types";

const props = defineProps<AngleSliderRangeProps>();
const { props: root, drawnValues, rtl, getAngle } = injectAngleSliderContext();

const path = computed(() => {
  const [first, ...rest] = drawnValues.value;
  if (first === undefined) return "";
  // One thumb fills from `min`. Several fill from the first to the last.
  const ends = rest.length ? [first, rest.at(-1)!] : [root.min, first];
  const [from, to] = ends.map(getAngle).sort((a, b) => a - b);
  return getArcPath(root.size, from!, to!, rtl.value);
});
</script>

<template>
  <path
    v-if="path"
    data-slot="angle-slider-range"
    :data-disabled="root.disabled ? '' : undefined"
    :d="path"
    :class="cn('stroke-primary', props.class)"
  />
</template>
