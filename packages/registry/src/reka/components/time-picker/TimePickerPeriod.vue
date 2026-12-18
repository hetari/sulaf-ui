<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerPeriodProps, TimePickerPeriodValue } from "./types";
import { getPeriodLabels, overlapsRange, to12Hour } from "./utils";

const props = withDefaults(defineProps<TimePickerPeriodProps>(), { type: "start" });
const forwarded = reactiveOmit(props, "type", "class");
const context = useTimePickerContext();

const time = computed(() => context.times[props.type]);

const items = computed<TimePickerColumnItem[]>(() => {
  const labels = getPeriodLabels(context.locale);
  return (["AM", "PM"] as const).map((period) => {
    const start = period === "AM" ? 0 : 12 * 3600;
    return {
      value: period,
      label: labels[period],
      disabled: !overlapsRange(
        start,
        start + 12 * 3600 - 1,
        context.limits[props.type].min,
        context.limits[props.type].max,
      ),
    };
  });
});
</script>

<template>
  <!-- Only a 12-hour cycle has a period, so this part is safe to keep in any layout. -->
  <TimePickerColumn
    v-if="context.hourCycle === 12"
    v-bind="forwarded"
    :data-type="context.range ? props.type : undefined"
    :items="items"
    :model-value="time ? to12Hour(time.hour).period : undefined"
    :label="
      props.label ??
      (context.range ? (props.type === 'start' ? 'Start AM or PM' : 'End AM or PM') : 'AM or PM')
    "
    :class="cn('w-14', props.class)"
    data-slot="time-picker-period"
    @update:model-value="context.setPart('period', $event as TimePickerPeriodValue, props.type)"
  />
</template>
