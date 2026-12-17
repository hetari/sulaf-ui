<script setup lang="ts">
import type { TimePickerProps } from "@sulaf/registry/reka/components/time-picker";

const props = withDefaults(defineProps<TimePickerProps>(), {
  modelValue: undefined,
  open: undefined,
  defaultValue: "09:00",
  hourStep: 1,
  minuteStep: 15,
  secondStep: 1,
});
</script>

<template>
  <div class="flex w-56 flex-col gap-2">
    <TimePicker v-bind="props">
      <TimePickerLabel>Appointment</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
    <!-- The step also sets how far the arrow keys move a part of the field. -->
    <p class="text-xs text-muted-foreground">The list steps by {{ props.minuteStep }} minutes.</p>
  </div>
</template>
