<script setup lang="ts">
import { ChevronLeft } from "@lucide/vue";
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { MonthPickerPrev, MonthRangePickerPrev, useForwardProps } from "reka-ui";

import { useMonthPickerContext } from "./context";
import type { MonthPickerPrevProps } from "./types";

const props = defineProps<MonthPickerPrevProps>();

defineSlots<{
  /** Replaces the arrow icon. */
  default?: (props: {
    /** True when there is no previous year to show. */
    disabled: boolean;
  }) => unknown;
}>();

const { range } = useMonthPickerContext();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <!-- No native `disabled`: at a limit the arrow would lose keyboard focus. `aria-disabled` stays. -->
  <component
    :is="range ? MonthRangePickerPrev : MonthPickerPrev"
    v-slot="{ disabled }"
    v-bind="forwarded"
    :disabled="undefined"
    data-slot="month-picker-prev"
    :class="
      cn(
        buttonVariants({ variant: 'outline' }),
        'size-7 bg-transparent p-0 opacity-50 transition-[color,opacity] hover:opacity-100 focus-visible:opacity-100 aria-disabled:cursor-default aria-disabled:opacity-25 aria-disabled:hover:opacity-25 pointer-coarse:size-11',
        props.class,
      )
    "
  >
    <slot :disabled="disabled">
      <ChevronLeft aria-hidden="true" class="size-4 rtl:rotate-180" />
    </slot>
  </component>
</template>
