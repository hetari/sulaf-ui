<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectHeatmapContext } from "./context";
import type { HeatmapPartProps } from "./types";
import { getMonthMarkers } from "./utils";

const props = withDefaults(defineProps<HeatmapPartProps>(), { as: "div" });
const forwarded = reactiveOmit(props, "class");

const { cells } = injectHeatmapContext();
const monthMarkers = computed(() => getMonthMarkers(cells.value));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="contribution-heatmap-months"
    aria-hidden="true"
    :class="
      cn(
        'col-start-2 row-start-1 flex gap-0.5 text-[10px] text-muted-foreground sm:gap-0.75',
        props.class,
      )
    "
  >
    <div v-for="(label, i) in monthMarkers" :key="i" class="relative w-full flex-1">
      <span v-if="label" class="absolute start-0 bottom-0 whitespace-nowrap">
        {{ label }}
      </span>
    </div>
  </Primitive>
</template>
