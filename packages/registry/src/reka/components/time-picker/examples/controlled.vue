<script setup lang="ts">
import { useDateFormat, useNow } from "@vueuse/core";
import { ref } from "vue";

const value = ref("08:15");
const now = useDateFormat(useNow(), "HH:mm");
</script>

<template>
  <div class="flex w-64 flex-col gap-3">
    <TimePicker v-model="value">
      <TimePickerLabel>Alarm</TimePickerLabel>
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
    <div class="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" @click="value = '06:00'">6:00</Button>
      <Button variant="outline" size="sm" @click="value = '12:00'">Noon</Button>
      <Button variant="outline" size="sm" @click="value = now">Now</Button>
    </div>
    <p class="text-xs text-muted-foreground">
      Value: <code>{{ value || "empty" }}</code>
    </p>
  </div>
</template>
