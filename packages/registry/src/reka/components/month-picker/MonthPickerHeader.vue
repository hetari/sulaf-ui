<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { MonthPickerHeader } from "reka-ui";

import MonthPickerHeading from "./MonthPickerHeading.vue";
import MonthPickerNext from "./MonthPickerNext.vue";
import MonthPickerPrev from "./MonthPickerPrev.vue";
import type { MonthPickerHeaderProps } from "./types";

const props = defineProps<MonthPickerHeaderProps>();

defineSlots<{
  /** Replaces the previous button, the year and the next button. */
  default?: () => unknown;
}>();

const forwarded = reactiveOmit(props, "class");
</script>

<template>
  <!-- The range header of Reka is the same element, so one serves both pickers. -->
  <MonthPickerHeader
    v-bind="forwarded"
    data-slot="month-picker-header"
    :class="cn('flex w-full items-center justify-between gap-2', props.class)"
  >
    <slot>
      <MonthPickerPrev />
      <MonthPickerHeading />
      <MonthPickerNext />
    </slot>
  </MonthPickerHeader>
</template>
