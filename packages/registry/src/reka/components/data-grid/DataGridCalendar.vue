<script setup lang="ts">
import { getLocalTimeZone, today } from "@internationalized/date";
import { ChevronLeft, ChevronRight } from "@lucide/vue";
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@sulaf/ui/components/ui/select";
import { cn } from "@sulaf/ui/lib/utils";
import {
  CalendarCell,
  CalendarCellTrigger,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHead,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarHeader,
  CalendarNext,
  CalendarPrev,
  CalendarRoot,
  useDateFormatter,
} from "reka-ui";
import type { DateValue } from "reka-ui";
import { createYear, toDate } from "reka-ui/date";
import { computed, shallowRef } from "vue";

import { useDataGridContext } from "./context";
import { popupMotion } from "./motion";
import type { DataGridCalendarProps } from "./types";

/** A calendar with a month and a year select, so a far date is two clicks away. */
const props = defineProps<DataGridCalendarProps>();
const emit = defineEmits<{ "update:modelValue": [value: DateValue] }>();

const { grid, disableAnimation } = useDataGridContext();

/** The month on screen. */
const shown = shallowRef<DateValue>(props.modelValue ?? today(getLocalTimeZone()));
const formatter = useDateFormatter(grid.locale);

const months = computed(() =>
  createYear({ dateObj: shown.value }).map((date) => ({
    value: date.month,
    label: formatter.custom(toDate(date), { month: "short", calendar: date.calendar.identifier }),
  })),
);
/** 100 years back and 20 ahead of the year on screen. */
const years = computed(() => Array.from({ length: 121 }, (_, i) => shown.value.year - 100 + i));

function pick(value: DateValue | DateValue[] | undefined) {
  if (value && !Array.isArray(value)) emit("update:modelValue", value);
}

const popup = computed(() =>
  cn(
    "max-h-60 origin-(--reka-select-content-transform-origin)",
    popupMotion(disableAnimation.value),
  ),
);
const step = cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "rtl:rotate-180");
</script>

<template>
  <CalendarRoot
    v-slot="{ grid: pages, weekDays }"
    v-model:placeholder="shown"
    :model-value="modelValue"
    :locale="grid.locale"
    :dir="grid.dir"
    prevent-deselect
    initial-focus
    data-slot="data-grid-calendar"
    class="p-3"
    @update:model-value="pick"
  >
    <CalendarHeader class="flex items-center gap-1">
      <CalendarPrev :class="step"><ChevronLeft /></CalendarPrev>
      <Select
        :model-value="shown.month"
        @update:model-value="shown = shown.set({ month: Number($event) })"
      >
        <SelectTrigger size="sm" aria-label="Month" class="flex-1"><SelectValue /></SelectTrigger>
        <SelectContent :class="popup">
          <SelectItem v-for="month in months" :key="month.value" :value="month.value">
            {{ month.label }}
          </SelectItem>
        </SelectContent>
      </Select>
      <Select
        :model-value="shown.year"
        @update:model-value="shown = shown.set({ year: Number($event) })"
      >
        <SelectTrigger size="sm" aria-label="Year" class="flex-1"><SelectValue /></SelectTrigger>
        <SelectContent :class="popup">
          <SelectItem v-for="year in years" :key="year" :value="year">{{ year }}</SelectItem>
        </SelectContent>
      </Select>
      <CalendarNext :class="step"><ChevronRight /></CalendarNext>
    </CalendarHeader>

    <CalendarGrid v-for="page in pages" :key="page.value.toString()" class="mt-3 w-full">
      <CalendarGridHead>
        <CalendarGridRow class="flex">
          <CalendarHeadCell
            v-for="day in weekDays"
            :key="day"
            class="text-muted-foreground flex-1 text-xs font-normal"
          >
            {{ day }}
          </CalendarHeadCell>
        </CalendarGridRow>
      </CalendarGridHead>
      <CalendarGridBody>
        <CalendarGridRow v-for="week in page.rows" :key="String(week[0])" class="mt-1 flex">
          <CalendarCell
            v-for="day in week"
            :key="day.toString()"
            :date="day"
            class="flex-1 text-center"
          >
            <CalendarCellTrigger
              :day="day"
              :month="page.value"
              :class="
                cn(
                  buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
                  'font-normal data-outside-view:text-muted-foreground',
                  'data-today:bg-accent data-selected:bg-primary! data-selected:text-primary-foreground!',
                )
              "
            />
          </CalendarCell>
        </CalendarGridRow>
      </CalendarGridBody>
    </CalendarGrid>
  </CalendarRoot>
</template>
