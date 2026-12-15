<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, injectProgressRootContext, useForwardProps } from "reka-ui";

import { useCircularProgressPercentage } from "./context";
import type { CircularProgressValueTextProps } from "./types";

const props = withDefaults(defineProps<CircularProgressValueTextProps>(), { as: "span" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const { modelValue, max } = injectProgressRootContext();
const percentage = useCircularProgressPercentage();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    dir="ltr"
    data-slot="circular-progress-value-text"
    :class="cn('relative text-xs font-medium tabular-nums', props.class)"
  >
    <slot :model-value="modelValue" :max="max" :percentage="percentage">
      {{ percentage === undefined ? "" : `${Math.round(percentage)}%` }}
    </slot>
  </Primitive>
</template>
