<script setup lang="ts">
import type { MiniCalendarProps } from "@sulaf/registry/reka/components/mini-calendar";

const props = withDefaults(defineProps<MiniCalendarProps>(), { days: 5 });
</script>

<template>
  <MiniCalendar v-slot="{ dates }" v-bind="props">
    <MiniCalendarPrev />
    <MiniCalendarDays>
      <MiniCalendarDay v-for="date in dates" :key="date.toString()" :date="date" v-slot="day">
        <span class="text-xs opacity-70">{{ day.weekday }}</span>
        <span class="text-base font-medium tabular-nums">{{ date.day }}</span>
      </MiniCalendarDay>
    </MiniCalendarDays>
    <MiniCalendarNext />
  </MiniCalendar>
</template>
