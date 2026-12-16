<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { PopoverArrow, useForwardProps } from "reka-ui";

import { useTourStepContext } from "./context";
import type { TourArrowProps } from "./types";

const props = withDefaults(defineProps<TourArrowProps>(), { width: 12, height: 6 });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const step = useTourStepContext();
</script>

<template>
  <PopoverArrow
    v-if="!step.centered.value"
    v-bind="forwarded"
    data-slot="tour-arrow"
    :class="cn('fill-popover', props.class)"
  />
</template>
