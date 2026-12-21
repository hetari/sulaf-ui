<script setup lang="ts">
import type { TimePickerProps } from "@sulaf/registry/reka/components/time-picker";

const props = withDefaults(defineProps<TimePickerProps>(), {
  modelValue: undefined,
  open: undefined,
  defaultValue: "09:30",
  min: "09:00",
  max: "17:00",
  minuteStep: 5,
});
</script>

<template>
  <div class="flex w-64 flex-col gap-2">
    <TimePicker v-bind="props">
      <TimePickerLabel>Opening hours</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
    <!-- Items outside the range are disabled. A time you type outside it marks the field invalid. -->
    <p class="text-xs text-muted-foreground">
      Pick a time between {{ props.min }} and {{ props.max }}.
    </p>
  </div>
</template>
