<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core";
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerHourProps } from "./types";
import { formatNumber, overlapsRange, steps, to12Hour, to24Hour } from "./utils";

const props = withDefaults(defineProps<TimePickerHourProps>(), { type: "start" });
const forwarded = reactiveOmit(props, "type");
const context = useTimePickerContext();

const time = computed(() => context.times[props.type]);
const is12Hour = computed(() => context.hourCycle === 12);

const items = computed<TimePickerColumnItem[]>(() => {
  const allowed = steps(24, context.hourStep);
  const period = time.value ? to12Hour(time.value.hour).period : "AM";
  const hours = is12Hour.value
    ? Array.from({ length: 12 }, (_, i) => i + 1).filter((hour12) =>
        allowed.some((hour24) => hour24 % 12 === hour12 % 12),
      )
    : allowed;
  return hours.map((hour) => {
    const hour24 = is12Hour.value ? to24Hour(hour, period) : hour;
    return {
      value: hour,
      label: formatNumber(context.locale, hour),
      disabled: !overlapsRange(
        hour24 * 3600,
        hour24 * 3600 + 3599,
        context.limits[props.type].min,
        context.limits[props.type].max,
      ),
    };
  });
});

const selected = computed(() => {
  if (!time.value) return undefined;
  return is12Hour.value ? to12Hour(time.value.hour).hour : time.value.hour;
});
</script>

<template>
  <TimePickerColumn
    v-bind="forwarded"
    :data-type="context.range ? props.type : undefined"
    :items="items"
    :model-value="selected"
    :label="
      props.label ??
      (context.range ? (props.type === 'start' ? 'Start hours' : 'End hours') : 'Hours')
    "
    data-slot="time-picker-hour"
    @update:model-value="context.setPart('hour', $event as number, props.type)"
  />
</template>
