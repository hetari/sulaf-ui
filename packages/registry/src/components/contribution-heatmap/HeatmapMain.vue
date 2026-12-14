<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";

import type { HeatmapPartProps } from "./types";

const props = withDefaults(defineProps<HeatmapPartProps>(), { as: "div" });
const forwarded = reactiveOmit(props, "class");
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="contribution-heatmap-main"
    :class="
      cn(
        'grid grid-cols-[auto_max-content] grid-rows-[auto_1fr] gap-x-3 gap-y-2 sm:gap-x-4',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
