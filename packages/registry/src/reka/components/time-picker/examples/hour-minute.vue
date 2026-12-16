<template>
  <div class="grid w-full max-w-md gap-4 sm:grid-cols-2">
    <TimePicker default-value="13:00" :hour-cycle="24">
      <TimePickerLabel>Hours and minutes</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
      </TimePickerContent>
    </TimePicker>
    <TimePicker default-value="13:00" :hour-cycle="24" :hour-step="3" :minute-step="30">
      <TimePickerLabel>Three-hour slots</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
      </TimePickerContent>
    </TimePicker>
  </div>
</template>
