<script setup lang="ts">
import { useMounted, useNavigatorLanguage } from "@vueuse/core";
import { computed } from "vue";

const { language } = useNavigatorLanguage();
const mounted = useMounted();

// The server does not know the browser language. Wait for the client, so both renders match.
const locale = computed(() => (mounted.value ? language.value : undefined));
</script>

<template>
  <div class="flex w-56 flex-col gap-2">
    <TimePicker :locale="locale" default-value="16:20">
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
    <p class="text-xs text-muted-foreground">Your browser language: {{ locale ?? "…" }}</p>
  </div>
</template>
