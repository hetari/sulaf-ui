<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core";
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerMinuteProps } from "./types";
import { formatNumber, overlapsRange, steps } from "./utils";

const props = withDefaults(defineProps<TimePickerMinuteProps>(), { type: "start" });
const forwarded = reactiveOmit(props, "type");
const context = useTimePickerContext();

const time = computed(() => context.times[props.type]);

const items = computed<TimePickerColumnItem[]>(() =>
  steps(60, context.minuteStep).map((minute) => {
    // Without an hour there is no way to tell if a minute is out of range.
    const start = time.value ? time.value.hour * 3600 + minute * 60 : 0;
    return {
      value: minute,
      label: formatNumber(context.locale, minute),
      disabled: time.value
        ? !overlapsRange(
            start,
            start + (context.showSeconds ? 59 : 0),
            context.limits[props.type].min,
            context.limits[props.type].max,
          )
        : false,
    };
  }),
);
</script>

<template>
  <TimePickerColumn
    v-bind="forwarded"
    :data-type="context.range ? props.type : undefined"
    :items="items"
    :model-value="time?.minute"
    :label="
      props.label ??
      (context.range ? (props.type === 'start' ? 'Start minutes' : 'End minutes') : 'Minutes')
    "
    data-slot="time-picker-minute"
    @update:model-value="context.setPart('minute', $event as number, props.type)"
  />
</template>
