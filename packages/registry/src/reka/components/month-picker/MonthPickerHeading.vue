<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { MonthPickerHeading, MonthRangePickerHeading, useForwardProps } from "reka-ui";

import { useMonthPickerContext } from "./context";
import type { MonthPickerHeadingProps } from "./types";

const props = defineProps<MonthPickerHeadingProps>();

defineSlots<{
  /** Replaces the year. */
  default?: (props: {
    /** The year on screen, in the locale. */
    headingValue: string;
  }) => unknown;
}>();

const { range } = useMonthPickerContext();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <component
    :is="range ? MonthRangePickerHeading : MonthPickerHeading"
    v-slot="{ headingValue }"
    v-bind="forwarded"
    data-slot="month-picker-heading"
    :class="cn('text-sm font-medium tabular-nums', props.class)"
  >
    <slot :heading-value="headingValue">{{ headingValue }}</slot>
  </component>
</template>
