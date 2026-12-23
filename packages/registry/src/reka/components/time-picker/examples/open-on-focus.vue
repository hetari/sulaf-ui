<script setup lang="ts">
import type { TimePickerProps } from "@sulaf/registry/reka/components/time-picker";

const props = withDefaults(defineProps<TimePickerProps>(), {
  modelValue: undefined,
  open: undefined,
  openOnFocus: true,
});
</script>

<template>
  <div class="flex w-56 flex-col gap-2">
    <TimePicker v-bind="props">
      <TimePickerLabel>Time</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
    <!-- Focus stays in the field, so you can keep typing while the list is open. -->
    <p class="text-xs text-muted-foreground">Select a part of the field to open the list.</p>
  </div>
</template>
