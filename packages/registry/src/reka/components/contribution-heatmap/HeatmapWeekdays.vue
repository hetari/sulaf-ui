<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import type { HeatmapPartProps, HeatmapWeekdaysProps } from "./types";

const props = withDefaults(defineProps<HeatmapPartProps & HeatmapWeekdaysProps>(), {
  as: "div",
  showAll: false,
});
const forwarded = reactiveOmit(props, "class", "showAll");

const days = computed(() =>
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, index) =>
    props.showAll || index % 2 === 1 ? day : "",
  ),
);
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="contribution-heatmap-weekdays"
    aria-hidden="true"
    :class="cn('col-start-1 row-start-2 flex flex-col gap-0.5 pt-px sm:gap-0.75', props.class)"
  >
    <span
      v-for="(day, i) in days"
      :key="i"
      class="flex h-3.5 items-center justify-start pe-1 text-[9px] leading-none text-muted-foreground sm:h-4 sm:text-[10px]"
    >
      {{ day }}
    </span>
  </Primitive>
</template>
