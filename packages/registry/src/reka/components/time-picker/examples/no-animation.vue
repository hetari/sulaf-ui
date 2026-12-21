<script setup lang="ts">
import type { TimePickerProps } from "@sulaf/registry/reka/components/time-picker";

const props = withDefaults(defineProps<TimePickerProps>(), {
  modelValue: undefined,
  open: undefined,
  defaultValue: "",
  defaultOpen: false,
  openOnFocus: false,
  inputGroupClickAction: "focus",
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
  showSeconds: false,
  disableAnimation: true,
});
</script>

<template>
  <div class="w-56">
    <TimePicker v-bind="props">
      <TimePickerLabel>Time</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerClear />
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerSecond v-if="props.showSeconds" />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
  </div>
</template>
