<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { YearPickerHeader } from "reka-ui";

import type { YearPickerHeaderProps } from "./types";
import YearPickerHeading from "./YearPickerHeading.vue";
import YearPickerNext from "./YearPickerNext.vue";
import YearPickerPrev from "./YearPickerPrev.vue";

const props = defineProps<YearPickerHeaderProps>();
defineSlots<{
  /** Replaces the two arrows and the heading. */
  default?: () => unknown;
}>();

const forwarded = reactiveOmit(props, "class");
</script>

<template>
  <YearPickerHeader
    v-bind="forwarded"
    data-slot="year-picker-header"
    :class="cn('flex w-full items-center justify-between gap-1', props.class)"
  >
    <slot>
      <YearPickerPrev />
      <YearPickerHeading />
      <YearPickerNext />
    </slot>
  </YearPickerHeader>
</template>
