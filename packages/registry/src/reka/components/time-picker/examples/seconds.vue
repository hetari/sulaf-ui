<script setup lang="ts">
import type { TimePickerProps } from "@sulaf/registry/reka/components/time-picker";

const props = withDefaults(defineProps<TimePickerProps>(), {
  modelValue: undefined,
  open: undefined,
  defaultValue: "14:30:45",
  showSeconds: true,
});
</script>

<template>
  <div class="w-64">
    <TimePicker v-bind="props">
      <TimePickerLabel>Departure</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerClear />
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerSecond />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
  </div>
</template>
