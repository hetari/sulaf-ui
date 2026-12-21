<script setup lang="ts">
import { DateFormatter, getLocalTimeZone, today } from "@internationalized/date";
import type { MonthPickerProps } from "@sulaf/registry/reka/components/month-picker";
import type { DateValue } from "reka-ui";
import { computed, shallowRef } from "vue";

const props = withDefaults(defineProps<MonthPickerProps>(), {
  locale: "en-US",
  disabled: false,
  readonly: false,
  preventDeselect: false,
});

const value = shallowRef<DateValue | undefined>(today(getLocalTimeZone()));
const label = computed(() =>
  value.value
    ? new DateFormatter(props.locale, { month: "long", year: "numeric" }).format(
        value.value.toDate(getLocalTimeZone()),
      )
    : "No month",
);
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <MonthPicker v-bind="props" v-model="value" :range="false" :multiple="false" />
    <p class="text-sm text-muted-foreground" aria-live="polite">{{ label }}</p>
  </div>
</template>
