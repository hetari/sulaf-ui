<script setup lang="ts">
import { computed, ref } from "vue";

const start = ref("09:00");
const end = ref("17:30");

// The end cannot be before the start.
const invalid = computed(() => Boolean(start.value && end.value && end.value < start.value));
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <div class="grid gap-4 sm:grid-cols-2">
      <TimePicker v-model="start" :max="end || undefined" :minute-step="5">
        <TimePickerLabel>Start</TimePickerLabel>
        <TimePickerInputGroup>
          <TimePickerTrigger />
        </TimePickerInputGroup>
        <TimePickerContent>
          <TimePickerHour />
          <TimePickerMinute />
          <TimePickerPeriod />
        </TimePickerContent>
      </TimePicker>
      <TimePicker v-model="end" :min="start || undefined" :invalid="invalid" :minute-step="5">
        <TimePickerLabel>End</TimePickerLabel>
        <TimePickerInputGroup>
          <TimePickerTrigger />
        </TimePickerInputGroup>
        <TimePickerContent>
          <TimePickerHour />
          <TimePickerMinute />
          <TimePickerPeriod />
        </TimePickerContent>
      </TimePicker>
    </div>
    <p class="text-xs text-muted-foreground">
      Each picker uses the other as its limit, so the list disables times that do not fit.
    </p>
  </div>
</template>
