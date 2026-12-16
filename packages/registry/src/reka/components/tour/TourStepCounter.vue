<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { useTourContext } from "./context";
import type { TourStepCounterProps } from "./types";

const props = withDefaults(defineProps<TourStepCounterProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "format"));

const root = useTourContext();
const text = computed(() => {
  const current = root.value.value + 1;
  return props.format
    ? props.format(current, root.total.value)
    : `${current} / ${root.total.value}`;
});
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="tour-step-counter"
    aria-live="polite"
    :class="cn('text-xs text-muted-foreground tabular-nums', props.class)"
  >
    <slot :current="root.value.value + 1" :total="root.total.value">{{ text }}</slot>
  </Primitive>
</template>
