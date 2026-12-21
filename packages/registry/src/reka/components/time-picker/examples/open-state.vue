<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const value = ref("10:00");
</script>

<template>
  <div class="flex w-64 flex-col gap-3">
    <TimePicker v-model="value" v-model:open="open">
      <TimePickerLabel>Meeting</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
    <Button variant="outline" size="sm" class="self-start" @click="open = !open">
      {{ open ? "Close the list" : "Open the list" }}
    </Button>
  </div>
</template>
