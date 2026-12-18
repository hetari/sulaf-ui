<script setup lang="ts">
import { DateFormatter, getLocalTimeZone } from "@internationalized/date";
import { CalendarIcon } from "@lucide/vue";
import type { MonthPickerProps } from "@sulaf/registry/reka/components/month-picker";
import { Button } from "@sulaf/ui/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@sulaf/ui/components/ui/popover";
import type { DateValue } from "reka-ui";
import { computed, shallowRef } from "vue";

const props = withDefaults(defineProps<MonthPickerProps>(), {
  locale: "en-US",
  disabled: false,
  readonly: false,
  preventDeselect: true,
  initialFocus: true,
});

const open = shallowRef(false);
const value = shallowRef<DateValue>();
const label = computed(() =>
  value.value
    ? new DateFormatter(props.locale, { month: "long", year: "numeric" }).format(
        value.value.toDate(getLocalTimeZone()),
      )
    : "Pick a month",
);

const pick = (month: DateValue | undefined) => {
  value.value = month;
  open.value = false;
};
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button variant="outline" class="w-52 justify-start font-normal">
        <CalendarIcon aria-hidden="true" />
        {{ label }}
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0">
      <MonthPicker
        v-bind="props"
        :range="false"
        :multiple="false"
        :model-value="value"
        @update:model-value="pick"
      />
    </PopoverContent>
  </Popover>
</template>
