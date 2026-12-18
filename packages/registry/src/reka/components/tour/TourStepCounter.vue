<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useTourContext } from "./context";
import type { TourPartProps } from "./types";

const props = withDefaults(defineProps<TourPartProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useTourContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="tour-step-counter"
    aria-live="polite"
    :class="cn('text-sm text-muted-foreground tabular-nums', props.class)"
  >
    <slot :current="root.value.value + 1" :total="root.total.value"
      >{{ root.value.value + 1 }} / {{ root.total.value }}</slot
    >
  </Primitive>
</template>
