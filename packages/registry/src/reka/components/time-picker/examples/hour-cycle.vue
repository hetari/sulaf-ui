<script setup lang="ts">
const value = "15:45";
</script>

<template>
  <div class="grid w-full max-w-md gap-4 sm:grid-cols-2">
    <TimePicker :default-value="value" :hour-cycle="12">
      <TimePickerLabel>12-hour</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
    <TimePicker :default-value="value" :hour-cycle="24">
      <TimePickerLabel>24-hour</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <!-- It renders nothing in a 24-hour cycle, so you can keep it in the layout. -->
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
  </div>
</template>
