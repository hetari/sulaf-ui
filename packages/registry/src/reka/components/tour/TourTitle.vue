<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useTourStepContext } from "./context";
import type { TourPartProps } from "./types";

const props = withDefaults(defineProps<TourPartProps>(), { as: "h2" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const step = useTourStepContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="tour-title"
    :id="step.titleId"
    :class="cn('text-base leading-none font-medium tracking-tight', props.class)"
  >
    <slot />
  </Primitive>
</template>
