<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { injectAngleSliderContext } from "./context";
import { PADDING, getArcPath, getSweep } from "./geometry";
import type { AngleSliderTrackProps } from "./types";

const props = defineProps<AngleSliderTrackProps>();
const { size, thickness, startAngle, endAngle, disabled, rtl } = injectAngleSliderContext();

const box = computed(() => (size.value + PADDING) * 2);
const path = computed(() =>
  getArcPath(
    size.value,
    startAngle.value,
    startAngle.value + getSweep(startAngle.value, endAngle.value),
    rtl.value,
  ),
);
</script>

<template>
  <svg
    data-slot="angle-slider-track"
    :data-disabled="disabled ? '' : undefined"
    :width="box"
    :height="box"
    :viewBox="`0 0 ${box} ${box}`"
    fill="none"
    stroke-linecap="round"
    :stroke-width="thickness"
    aria-hidden="true"
    focusable="false"
    class="absolute inset-0"
  >
    <path data-slot="angle-slider-rail" :d="path" :class="cn('stroke-muted', props.class)" />
    <slot />
  </svg>
</template>
