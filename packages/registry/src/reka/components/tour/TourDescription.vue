<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useTourStepContext } from "./context";
import type { TourPartProps } from "./types";

const props = withDefaults(defineProps<TourPartProps>(), { as: "p" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const step = useTourStepContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="tour-description"
    :id="step.descriptionId"
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </Primitive>
</template>
