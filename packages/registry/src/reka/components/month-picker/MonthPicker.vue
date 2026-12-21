<script setup lang="ts" generic="T extends MonthPickerValue = MonthPickerValue">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { DateValue } from "reka-ui";
import { MonthPickerRoot, MonthRangePickerRoot, useForwardPropsEmits } from "reka-ui";
import type { Grid } from "reka-ui/date";
import type { ComputedRef } from "vue";
import { computed, toRef } from "vue";

import { provideMonthPickerContext } from "./context";
import MonthPickerGrid from "./MonthPickerGrid.vue";
import MonthPickerHeader from "./MonthPickerHeader.vue";
import type { MonthPickerEmits, MonthPickerProps, MonthPickerValue } from "./types";

const props = defineProps<MonthPickerProps<T>>();
const emits = defineEmits<MonthPickerEmits<T>>();

defineSlots<{
  /** Replaces the header and the grid. */
  default?: (props: {
    /** The month that has focus. */
    date: DateValue;
    /** The months of the year on screen. */
    grid: Grid<DateValue>;
    /** The locale in use. */
    locale: string;
    /** The selected value. */
    modelValue: MonthPickerValue | undefined;
  }) => unknown;
}>();

provideMonthPickerContext({ range: toRef(() => Boolean(props.range)) });

// Typed loosely: the value type depends on `range`, which the dynamic root cannot express.
const forwarded: ComputedRef<object> = useForwardPropsEmits(
  reactiveOmit(props, "class", "range"),
  emits,
);

// A value of the other shape, such as one kept after `range` changed, is not passed on.
const misfits = (value: unknown) =>
  Boolean(value) && Boolean(props.range) !== "start" in (value as object);
const dropped = computed(() => ({
  ...(misfits(props.modelValue) ? { modelValue: null } : {}),
  ...(misfits(props.defaultValue) ? { defaultValue: undefined } : {}),
}));
</script>

<template>
  <component
    :is="range ? MonthRangePickerRoot : MonthPickerRoot"
    v-slot="slotProps"
    v-bind="{ ...forwarded, ...dropped }"
    data-slot="month-picker"
    :class="cn('flex w-fit flex-col gap-4 p-3', props.class)"
  >
    <slot v-bind="slotProps">
      <MonthPickerHeader />
      <MonthPickerGrid />
    </slot>
  </component>
</template>
