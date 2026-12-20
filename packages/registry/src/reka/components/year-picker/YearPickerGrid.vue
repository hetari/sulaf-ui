<script setup lang="ts">
import { getLocalTimeZone, isSameYear, toCalendar, today } from "@internationalized/date";
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import {
  YearPickerCell,
  YearPickerCellTrigger,
  YearPickerGrid,
  YearPickerGridBody,
  YearPickerGridRow,
  YearRangePickerCell,
  YearRangePickerCellTrigger,
  YearRangePickerGrid,
  injectYearPickerRootContext,
  injectYearRangePickerRootContext,
  useForwardProps,
} from "reka-ui";
import type { DateValue } from "reka-ui";

import { useYearPickerContext } from "./context";
import type { YearPickerGridProps } from "./types";

const props = defineProps<YearPickerGridProps>();
defineSlots<{
  /** Replaces the text of each year cell. */
  default?: (props: {
    /** The year of the cell. */
    year: DateValue;
    /** The year as text, in the locale. */
    yearValue: string;
    /** True for a selected year. */
    selected: boolean;
    /** True for the current year. */
    today: boolean;
    /** True for a disabled year. */
    disabled: boolean;
    /** True for an unavailable year. */
    unavailable: boolean;
  }) => unknown;
}>();

const { range } = useYearPickerContext();
const { grid } = range.value ? injectYearRangePickerRootContext() : injectYearPickerRootContext();
// The range trigger of Reka has `aria-pressed`, the single one does not.
const single = range.value ? undefined : injectYearPickerRootContext();
const thisYear = today(getLocalTimeZone());
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <component
    :is="range ? YearRangePickerGrid : YearPickerGrid"
    v-bind="forwarded"
    role="grid"
    data-slot="year-picker-grid"
    :class="
      cn('w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-1', props.class)
    "
  >
    <!-- The grid body and row of Reka are the same for both pickers. -->
    <!-- No `aria-label` of Reka on a year: the name is the text on screen, also of a custom slot. -->
    <YearPickerGridBody>
      <YearPickerGridRow v-for="(years, index) in grid.rows" :key="index">
        <!-- With `range`, the cell draws the band that joins the start and the end. -->
        <component
          :is="range ? YearRangePickerCell : YearPickerCell"
          v-for="year in years"
          :key="year.toString()"
          :date="year"
          data-slot="year-picker-cell"
          :class="
            cn(
              'p-0 text-center text-sm',
              range &&
                'first:has-data-selected:rounded-s-md last:has-data-selected:rounded-e-md has-data-highlighted:bg-accent has-data-highlighted-start:rounded-s-md has-data-highlighted-end:rounded-e-md has-data-selected:bg-accent has-data-selection-start:rounded-s-md has-data-selection-end:rounded-e-md',
            )
          "
        >
          <component
            :is="range ? YearRangePickerCellTrigger : YearPickerCellTrigger"
            v-slot="state"
            :year="year"
            as="button"
            type="button"
            v-bind="single?.isYearSelected(year) ? { 'aria-pressed': true } : {}"
            :aria-label="undefined"
            :aria-current="
              isSameYear(year, toCalendar(thisYear, year.calendar)) ? 'date' : undefined
            "
            data-slot="year-picker-cell-trigger"
            :class="
              cn(
                buttonVariants({ variant: 'ghost' }),
                'relative h-9 w-full px-0 font-normal tabular-nums transition-colors focus-visible:z-10 [&[data-today]:not([data-selected])]:bg-accent [&[data-today]:not([data-selected])]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-unavailable:text-muted-foreground data-unavailable:line-through pointer-coarse:h-11 data-today:after:absolute data-today:after:inset-x-0 data-today:after:bottom-1 data-today:after:mx-auto data-today:after:size-1 data-today:after:rounded-full data-today:after:bg-current',
                range
                  ? 'data-selection-start:bg-primary data-selection-start:text-primary-foreground data-selection-start:hover:bg-primary/90 dark:data-selection-start:hover:bg-primary/90 data-selection-start:hover:text-primary-foreground data-selection-end:bg-primary data-selection-end:text-primary-foreground data-selection-end:hover:bg-primary/90 dark:data-selection-end:hover:bg-primary/90 data-selection-end:hover:text-primary-foreground forced-colors:data-selected:underline'
                  : 'data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:bg-primary/90 dark:data-selected:hover:bg-primary/90 data-selected:hover:text-primary-foreground forced-colors:data-selected:underline',
              )
            "
          >
            <slot v-bind="state" :year="year">{{ state.yearValue }}</slot>
          </component>
        </component>
      </YearPickerGridRow>
    </YearPickerGridBody>
  </component>
</template>
