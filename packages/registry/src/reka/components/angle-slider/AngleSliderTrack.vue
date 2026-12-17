<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { injectAngleSliderContext } from "./context";
import { PADDING, getArcPath, getSweep } from "./geometry";
import type { AngleSliderTrackProps } from "./types";

const props = defineProps<AngleSliderTrackProps>();
const { props: root, rtl } = injectAngleSliderContext();

const box = computed(() => (root.size + PADDING) * 2);
const path = computed(() => {
  const end = root.startAngle + getSweep(root.startAngle, root.endAngle);
  return getArcPath(root.size, root.startAngle, end, rtl.value);
});
</script>

<template>
  <svg
    data-slot="angle-slider-track"
    :data-disabled="root.disabled ? '' : undefined"
    :width="box"
    :height="box"
    :viewBox="`0 0 ${box} ${box}`"
    fill="none"
    stroke-linecap="round"
    :stroke-width="root.thickness"
    aria-hidden="true"
    focusable="false"
    class="absolute inset-0"
  >
    <path data-slot="angle-slider-rail" :d="path" :class="cn('stroke-muted', props.class)" />
    <slot />
  </svg>
</template>
