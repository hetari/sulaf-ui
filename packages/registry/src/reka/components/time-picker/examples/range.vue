<script setup lang="ts">
import type {
  TimePickerProps,
  TimePickerRangeValue,
} from "@sulaf/registry/reka/components/time-picker";

const props = withDefaults(defineProps<Omit<TimePickerProps<TimePickerRangeValue>, "range">>(), {
  modelValue: undefined,
  open: undefined,
  defaultValue: () => ({ start: "09:00", end: "17:30" }),
  defaultOpen: false,
  openOnFocus: false,
  inputGroupClickAction: "focus",
  allowWrap: false,
  hourStep: 1,
  minuteStep: 5,
  secondStep: 1,
  showSeconds: false,
});
</script>

<template>
  <div class="w-80 max-w-full">
    <TimePicker v-bind="props" range>
      <TimePickerLabel>Opening hours</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerClear />
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent class="flex-col gap-2 sm:flex-row sm:gap-4">
        <div v-for="type in ['start', 'end'] as const" :key="type" class="flex flex-col">
          <p class="px-2 pt-1 text-xs text-muted-foreground">
            {{ type === "start" ? "Start" : "End" }}
          </p>
          <div class="flex gap-1">
            <TimePickerHour :type="type" class="h-44" />
            <TimePickerMinute :type="type" class="h-44" />
            <TimePickerSecond v-if="props.showSeconds" :type="type" class="h-44" />
            <TimePickerPeriod :type="type" class="h-44" />
          </div>
        </div>
      </TimePickerContent>
    </TimePicker>
  </div>
</template>
