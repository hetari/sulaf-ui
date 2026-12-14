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
    data-slot="contribution-heatmap-row"
    role="row"
    :class="cn('flex gap-0.5 sm:gap-0.75', props.class)"
  >
    <slot />
  </Primitive>
</template>
