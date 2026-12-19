<script setup lang="ts">
import { Tooltip, TooltipContent, TooltipTrigger } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";

import { injectHeatmapContext } from "./context";
import type { HeatmapLegendProps, HeatmapPartProps } from "./types";
import { getPaletteColor, getTooltipMotion } from "./utils";

const props = defineProps<HeatmapPartProps & HeatmapLegendProps>();
defineSlots<{
  /** Before the swatches. Default: "Less". */
  before?: () => unknown;
  /** After the swatches. Default: "More". */
  after?: () => unknown;
  /** At the end of the legend. */
  default?: () => unknown;
}>();
const forwarded = reactiveOmit(props, "class", "label");

const { thresholds, palette, disableAnimation } = injectHeatmapContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="contribution-heatmap-legend"
    :class="
      cn(
        'flex w-full items-center justify-between gap-3 text-xs text-muted-foreground',
        props.class,
      )
    "
  >
    <span v-if="props.label" class="hidden sm:inline">{{ props.label }}</span>

    <div class="ms-auto flex items-center gap-1.5">
      <slot name="before">
        <span class="me-0.5 text-[10px]">Less</span>
      </slot>
      <div class="flex items-center gap-1">
        <!-- Not a HeatmapCell: a swatch is not a day in the grid and does not emit `click:cell`. -->
        <Tooltip v-for="(min, level) in thresholds" :key="level">
          <TooltipTrigger as-child>
            <span
              data-slot="contribution-heatmap-legend-item"
              role="img"
              tabindex="0"
              :aria-label="`${min}+ contributions`"
              :data-level="level"
              :class="
                cn(
                  'size-3 rounded-[3px] border border-border/50 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-3.5',
                  getPaletteColor(palette, level),
                )
              "
            />
          </TooltipTrigger>
          <TooltipContent
            class="data-[state=instant-open]:animate-none"
            :class="getTooltipMotion(!disableAnimation)"
          >
            {{ min }}+ contributions
          </TooltipContent>
        </Tooltip>
      </div>
      <slot name="after">
        <span class="ms-0.5 text-[10px]">More</span>
      </slot>
    </div>

    <slot />
  </Primitive>
</template>
