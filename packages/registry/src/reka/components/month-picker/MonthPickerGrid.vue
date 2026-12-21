<script setup lang="ts">
import { getLocalTimeZone, isSameMonth, toCalendar, today } from "@internationalized/date";
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { DateValue } from "reka-ui";
import {
  MonthPickerCell,
  MonthPickerCellTrigger,
  MonthPickerGrid,
  MonthPickerGridBody,
  MonthPickerGridRow,
  MonthRangePickerCell,
  MonthRangePickerCellTrigger,
  MonthRangePickerGrid,
  injectMonthPickerRootContext,
  injectMonthRangePickerRootContext,
  useForwardProps,
} from "reka-ui";

import { useMonthPickerContext } from "./context";
import type { MonthPickerGridProps } from "./types";

const props = defineProps<MonthPickerGridProps>();

defineSlots<{
  /** Replaces the text of each month cell. */
  default?: (props: {
    /** The month of the cell. */
    month: DateValue;
    /** The short month name, in the locale. */
    monthValue: string;
    /** True for a selected month. */
    selected: boolean;
    /** True for the current month. */
    today: boolean;
    /** True for a disabled month. */
    disabled: boolean;
    /** True for an unavailable month. */
    unavailable: boolean;
  }) => unknown;
}>();

const { range } = useMonthPickerContext();
// `range` picks the Reka root, so only that root's context exists.
const root = range.value ? injectMonthRangePickerRootContext() : injectMonthPickerRootContext();
const { grid } = root;
const fullName = (month: DateValue) =>
  root.formatter.custom(month.toDate(getLocalTimeZone()), { month: "long", year: "numeric" });
// The range trigger of Reka has `aria-pressed`, the single one does not.
const single = range.value ? undefined : injectMonthPickerRootContext();
const thisMonth = today(getLocalTimeZone());
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <component
    :is="range ? MonthRangePickerGrid : MonthPickerGrid"
    v-bind="forwarded"
    role="grid"
    data-slot="month-picker-grid"
    :class="cn('w-full border-separate border-spacing-x-0 border-spacing-y-1', props.class)"
  >
    <!-- The grid body and row of Reka are the same for both pickers. -->
    <MonthPickerGridBody>
      <MonthPickerGridRow v-for="(months, index) in grid.rows" :key="index">
        <component
          :is="range ? MonthRangePickerCell : MonthPickerCell"
          v-for="month in months"
          :key="month.toString()"
          :date="month"
          data-slot="month-picker-cell"
          :class="
            cn(
              'p-0 text-center text-sm',
              range &&
                'first:has-data-selected:rounded-s-md last:has-data-selected:rounded-e-md has-data-highlighted:bg-accent has-data-highlighted-start:rounded-s-md has-data-highlighted-end:rounded-e-md has-data-selected:bg-accent has-data-selection-start:rounded-s-md has-data-selection-end:rounded-e-md',
            )
          "
        >
          <component
            :is="range ? MonthRangePickerCellTrigger : MonthPickerCellTrigger"
            v-slot="state"
            :month="month"
            as="button"
            type="button"
            v-bind="single?.isMonthSelected(month) ? { 'aria-pressed': true } : {}"
            :aria-label="undefined"
            :aria-current="
              isSameMonth(month, toCalendar(thisMonth, month.calendar)) ? 'date' : undefined
            "
            data-slot="month-picker-cell-trigger"
            :class="
              cn(
                buttonVariants({ variant: 'ghost' }),
                'relative h-9 w-16 px-2 font-normal transition-colors focus-visible:z-10 [&[data-today]:not([data-selected])]:bg-accent [&[data-today]:not([data-selected])]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-unavailable:text-muted-foreground data-unavailable:line-through pointer-coarse:h-11 data-today:after:absolute data-today:after:inset-x-0 data-today:after:bottom-1 data-today:after:mx-auto data-today:after:size-1 data-today:after:rounded-full data-today:after:bg-current',
                range
                  ? 'data-selection-start:bg-primary data-selection-start:text-primary-foreground data-selection-start:hover:bg-primary/90 dark:data-selection-start:hover:bg-primary/90 data-selection-start:hover:text-primary-foreground data-selection-end:bg-primary data-selection-end:text-primary-foreground data-selection-end:hover:bg-primary/90 dark:data-selection-end:hover:bg-primary/90 data-selection-end:hover:text-primary-foreground forced-colors:data-selected:underline'
                  : 'data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:bg-primary/90 dark:data-selected:hover:bg-primary/90 data-selected:hover:text-primary-foreground forced-colors:data-selected:underline',
              )
            "
          >
            <slot v-bind="state" :month="month">{{ state.monthValue }}</slot>
            <!-- Instead of the `aria-label` of Reka, which does not contain the text on screen. -->
            <span class="sr-only">{{ fullName(month) }}</span>
          </component>
        </component>
      </MonthPickerGridRow>
    </MonthPickerGridBody>
  </component>
</template>
