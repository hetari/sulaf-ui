<script setup lang="ts">
import type { TimePickerProps } from "@sulaf/registry/reka/components/time-picker";

const props = withDefaults(defineProps<TimePickerProps>(), {
  modelValue: undefined,
  open: undefined,
  inputGroupClickAction: "open",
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
    <p class="text-xs text-muted-foreground">Click the empty space in the field.</p>
  </div>
</template>
