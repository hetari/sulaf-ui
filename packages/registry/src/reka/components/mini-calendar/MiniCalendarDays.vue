<script setup lang="ts">
import { toCalendarDate } from "@internationalized/date";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { AcceptableValue, DateValue } from "reka-ui";
import { ToggleGroupRoot, useForwardProps } from "reka-ui";

import { useMiniCalendarContext } from "./context";
import MiniCalendarDay from "./MiniCalendarDay.vue";
import type { MiniCalendarDaysProps } from "./types";

// The arrow keys stop at the first and last day, unless `loop` is set.
const props = withDefaults(defineProps<MiniCalendarDaysProps>(), { loop: false });

defineSlots<{
  /** Replaces the day buttons. */
  default?: (props: {
    /** The days on screen. */
    dates: DateValue[];
  }) => unknown;
}>();

const { dates, selected, select } = useMiniCalendarContext();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

function onSelect(key: AcceptableValue | AcceptableValue[]) {
  // A second click on the selected day sends nothing, and the day stays selected.
  const date = dates.value.find((day) => toCalendarDate(day).toString() === key);
  if (date) select(date);
}
</script>

<template>
  <!-- `null`, not `undefined`: with `undefined`, Reka keeps its own state and a second click unpresses the day. -->
  <ToggleGroupRoot
    v-bind="forwarded"
    type="single"
    :model-value="selected ?? null"
    aria-label="Days"
    data-slot="mini-calendar-days"
    :class="cn('flex min-w-0 gap-1', props.class)"
    @update:model-value="onSelect"
  >
    <slot :dates="dates">
      <MiniCalendarDay v-for="date in dates" :key="date.toString()" :date="date" />
    </slot>
  </ToggleGroupRoot>
</template>
