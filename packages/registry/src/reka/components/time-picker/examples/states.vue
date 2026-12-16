<template>
  <div class="grid w-full max-w-md gap-4 sm:grid-cols-2">
    <TimePicker default-value="09:00" disabled>
      <TimePickerLabel>Disabled</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
    </TimePicker>
    <TimePicker default-value="09:00" readonly>
      <TimePickerLabel>Read only</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
    </TimePicker>
    <TimePicker default-value="09:00" invalid>
      <TimePickerLabel>Invalid</TimePickerLabel>
      <TimePickerInputGroup>
        <TimePickerTrigger />
      </TimePickerInputGroup>
      <TimePickerContent>
        <TimePickerHour />
        <TimePickerMinute />
        <TimePickerPeriod />
      </TimePickerContent>
    </TimePicker>
    <TimePicker>
      <TimePickerLabel>Empty</TimePickerLabel>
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
