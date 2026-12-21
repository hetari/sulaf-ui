<script setup lang="ts" generic="T extends YearPickerValue = YearPickerValue">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { YearPickerRoot, YearRangePickerRoot, useForwardPropsEmits } from "reka-ui";
import type { DateValue } from "reka-ui";
import type { ComputedRef } from "vue";
import { computed, toRef } from "vue";

import { provideYearPickerContext } from "./context";
import type { YearPickerEmits, YearPickerProps, YearPickerValue } from "./types";
import YearPickerGrid from "./YearPickerGrid.vue";
import YearPickerHeader from "./YearPickerHeader.vue";

const props = defineProps<YearPickerProps<T>>();
const emits = defineEmits<YearPickerEmits<T>>();

defineSlots<{
  /** Replaces the header and the grid. */
  default?: (props: {
    /** The year in focus. */
    date: DateValue;
    /** The years on screen. */
    grid: { value: DateValue; cells: DateValue[]; rows: DateValue[][] };
    /** The locale in use. */
    locale: string;
    /** The selected value. */
    modelValue: YearPickerValue | undefined;
  }) => unknown;
}>();

provideYearPickerContext({ range: toRef(() => Boolean(props.range)) });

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
    :is="range ? YearRangePickerRoot : YearPickerRoot"
    v-slot="slotProps"
    v-bind="{ ...forwarded, ...dropped }"
    data-slot="year-picker"
    :class="cn('flex w-64 flex-col gap-4 p-3', props.class)"
  >
    <slot v-bind="slotProps">
      <YearPickerHeader />
      <YearPickerGrid />
    </slot>
  </component>
</template>
