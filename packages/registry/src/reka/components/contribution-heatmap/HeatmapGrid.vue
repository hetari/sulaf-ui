<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useDirection } from "reka-ui";
import { computed } from "vue";

import { injectHeatmapContext } from "./context";
import type { HeatmapPartProps } from "./types";
import { getRevealMotion, groupCellsByRow } from "./utils";

const props = defineProps<HeatmapPartProps>();
const forwarded = reactiveOmit(props, "class");

const { cells, disableAnimation } = injectHeatmapContext();
const cellGrid = computed(() => groupCellsByRow(cells.value));
const direction = useDirection();

/** Row and column steps of each arrow key, from left to right. */
const STEPS: Record<string, [number, number]> = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
};

function onKeydown(event: KeyboardEvent) {
  const step = STEPS[event.key];
  const { target, currentTarget } = event;
  if (!step || !(target instanceof HTMLElement) || target.getAttribute("role") !== "gridcell") {
    return;
  }

  event.preventDefault();
  const row = Number(target.dataset.row) + step[0];
  const col = Number(target.dataset.col) + step[1] * (direction.value === "rtl" ? -1 : 1);
  (currentTarget as HTMLElement)
    .querySelector<HTMLElement>(`[data-row="${row}"][data-col="${col}"]`)
    ?.focus();
}
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="contribution-heatmap-grid"
    role="grid"
    aria-label="Contributions by day"
    :class="
      cn(
        'col-start-2 row-start-2 flex flex-col gap-0.5 sm:gap-0.75',
        getRevealMotion(!disableAnimation),
        props.class,
      )
    "
    @keydown="onKeydown"
  >
    <slot :cells="cells" :cell-grid="cellGrid" />
  </Primitive>
</template>
