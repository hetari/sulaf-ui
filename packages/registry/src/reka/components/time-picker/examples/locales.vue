<script setup lang="ts">
const locales = [
  { locale: "en-US", label: "English (US)" },
  { locale: "en-GB", label: "English (UK)" },
  { locale: "de-DE", label: "Deutsch" },
  { locale: "ja-JP", label: "日本語" },
  { locale: "hi-IN", label: "हिन्दी" },
  { locale: "ar-EG", label: "العربية" },
];
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-2 md:grid-cols-3">
    <TimePicker
      v-for="item in locales"
      :key="item.locale"
      :locale="item.locale"
      default-value="18:05"
    >
      <TimePickerLabel>{{ item.label }}</TimePickerLabel>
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
</template>
