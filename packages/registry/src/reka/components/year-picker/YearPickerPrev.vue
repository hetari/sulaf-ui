<script setup lang="ts">
import { ChevronLeft } from "@lucide/vue";
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { YearPickerPrev, YearRangePickerPrev, useForwardProps } from "reka-ui";

import { useYearPickerContext } from "./context";
import type { YearPickerPrevProps } from "./types";

const props = defineProps<YearPickerPrevProps>();
defineSlots<{
  /** Replaces the arrow icon. */
  default?: (props: {
    /** No previous page is left. */
    disabled: boolean;
  }) => unknown;
}>();

const { range } = useYearPickerContext();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <!-- No native `disabled`: at a limit the arrow would lose keyboard focus. `aria-disabled` stays. -->
  <component
    :is="range ? YearRangePickerPrev : YearPickerPrev"
    v-slot="{ disabled }"
    v-bind="forwarded"
    :disabled="undefined"
    data-slot="year-picker-prev"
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
