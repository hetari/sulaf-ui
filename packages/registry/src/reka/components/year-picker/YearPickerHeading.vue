<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { YearPickerHeading, YearRangePickerHeading, useForwardProps } from "reka-ui";

import { useYearPickerContext } from "./context";
import type { YearPickerHeadingProps } from "./types";

const props = defineProps<YearPickerHeadingProps>();
defineSlots<{
  /** Replaces the heading text. */
  default?: (props: {
    /** The first and last year on screen. */
    headingValue: string;
  }) => unknown;
}>();

const { range } = useYearPickerContext();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <component
    :is="range ? YearRangePickerHeading : YearPickerHeading"
    v-slot="{ headingValue }"
    v-bind="forwarded"
    data-slot="year-picker-heading"
    :class="cn('text-sm font-medium tabular-nums', props.class)"
  >
    <slot :heading-value="headingValue">{{ headingValue }}</slot>
  </component>
</template>
