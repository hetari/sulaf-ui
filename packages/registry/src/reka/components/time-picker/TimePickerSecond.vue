<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core";
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerSecondProps } from "./types";
import { formatNumber, isInRange, steps } from "./utils";

const props = withDefaults(defineProps<TimePickerSecondProps>(), { type: "start" });
const forwarded = reactiveOmit(props, "type");
const context = useTimePickerContext();

const time = computed(() => context.times[props.type]);

const items = computed<TimePickerColumnItem[]>(() =>
  steps(60, context.secondStep).map((second) => ({
    value: second,
    label: formatNumber(context.locale, second),
    disabled: time.value
      ? !isInRange(
          { ...time.value, second },
          context.limits[props.type].min,
          context.limits[props.type].max,
        )
      : false,
  })),
);
</script>

<template>
  <TimePickerColumn
    v-bind="forwarded"
    :data-type="context.range ? props.type : undefined"
    :items="items"
    :model-value="time?.second"
    :label="
      props.label ??
      (context.range ? (props.type === 'start' ? 'Start seconds' : 'End seconds') : 'Seconds')
    "
    data-slot="time-picker-second"
    @update:model-value="context.setPart('second', $event as number, props.type)"
  />
</template>
