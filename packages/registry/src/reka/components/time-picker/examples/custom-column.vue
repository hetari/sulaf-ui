<script setup lang="ts">
import { ref } from "vue";

const value = ref("");

const presets = [
  { value: "08:00", label: "Morning" },
  { value: "12:30", label: "Lunch" },
  { value: "18:00", label: "Evening" },
  { value: "22:00", label: "Night" },
];
</script>

<template>
  <div class="w-64">
    <TimePicker v-model="value" :hour-cycle="24">
      <TimePickerLabel>Reminder</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerClear />
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <!-- `TimePickerColumn` is the list that the other columns use. Give it your own items. -->
        <TimePickerColumn
          :items="presets"
          :model-value="presets.find((preset) => preset.value === value)?.value"
          label="Presets"
          class="w-24"
          @update:model-value="value = String($event)"
        />
        <TimePickerHour />
        <TimePickerMinute />
      </TimePickerContent>
    </TimePicker>
  </div>
</template>
