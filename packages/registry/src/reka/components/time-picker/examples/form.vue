<script setup lang="ts">
import { ref } from "vue";

const time = ref("");
const error = ref("");
const submitted = ref("");

function onSubmit(event: Event) {
  // The picker adds a hidden input with `name`, so a native form can read it.
  const data = new FormData(event.currentTarget as HTMLFormElement);
  const value = String(data.get("time") ?? "");
  error.value = value ? "" : "Pick a time.";
  submitted.value = value;
}
</script>

<template>
  <form class="flex w-64 flex-col gap-4" novalidate @submit.prevent="onSubmit">
    <div class="flex flex-col gap-2">
      <TimePicker v-model="time" name="time" required :invalid="Boolean(error)">
        <TimePickerLabel>Pickup time</TimePickerLabel>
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
      <p v-if="error" role="alert" class="text-xs text-destructive">{{ error }}</p>
      <p v-else class="text-xs text-muted-foreground">We open at 8:00.</p>
    </div>
    <Button type="submit">Book</Button>
    <p v-if="submitted" class="text-xs text-muted-foreground">
      Sent <code>time={{ submitted }}</code>
    </p>
  </form>
</template>
