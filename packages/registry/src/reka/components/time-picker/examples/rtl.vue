<script setup lang="ts">
import { ConfigProvider } from "reka-ui";
</script>

<template>
  <!-- `dir` and `locale` come from the provider, so every part follows them. -->
  <ConfigProvider dir="rtl" locale="ar-EG">
    <div class="w-56" dir="rtl">
      <TimePicker default-value="21:30">
        <TimePickerLabel>وقت التذكير</TimePickerLabel>
        <TimePickerInputGroup>
          <TimePickerClear />
          <TimePickerTrigger />
        </TimePickerInputGroup>
        <TimePickerContent>
          <TimePickerHour />
          <TimePickerMinute />
          <TimePickerPeriod />
        </TimePickerContent>
      </TimePicker>
    </div>
  </ConfigProvider>
</template>
