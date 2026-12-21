<script setup lang="ts">
import { DateFormatter, getLocalTimeZone, today } from "@internationalized/date";
import type { MiniCalendarProps } from "@sulaf/registry/reka/components/mini-calendar";
import type { DateValue } from "reka-ui";
import { computed, shallowRef } from "vue";

const props = withDefaults(defineProps<MiniCalendarProps>(), { days: 5 });

const date = shallowRef<DateValue>(today(getLocalTimeZone()));
const label = computed(() =>
  new DateFormatter(props.locale ?? "en-US", { dateStyle: "full" }).format(
    date.value.toDate(getLocalTimeZone()),
  ),
);
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <MiniCalendar v-bind="props" v-model="date" />
    <p class="text-sm text-muted-foreground">{{ label }}</p>
  </div>
</template>
