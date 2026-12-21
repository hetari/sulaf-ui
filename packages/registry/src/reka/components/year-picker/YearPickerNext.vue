<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { YearPickerNext, YearRangePickerNext, useForwardProps } from "reka-ui";

import { useYearPickerContext } from "./context";
import type { YearPickerNextProps } from "./types";

const props = defineProps<YearPickerNextProps>();
defineSlots<{
  /** Replaces the arrow icon. */
  default?: (props: {
    /** No next page is left. */
    disabled: boolean;
  }) => unknown;
}>();

const { range } = useYearPickerContext();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <!-- No native `disabled`: at a limit the arrow would lose keyboard focus. `aria-disabled` stays. -->
  <component
    :is="range ? YearRangePickerNext : YearPickerNext"
    v-slot="{ disabled }"
    v-bind="forwarded"
    :disabled="undefined"
    data-slot="year-picker-next"
    :class="
      cn(
        buttonVariants({ variant: 'outline' }),
        'size-7 bg-transparent p-0 opacity-50 transition-[color,opacity] hover:opacity-100 focus-visible:opacity-100 aria-disabled:cursor-default aria-disabled:opacity-25 aria-disabled:hover:opacity-25 pointer-coarse:size-11',
        props.class,
      )
    "
  >
    <slot :disabled="disabled">
      <ChevronRight aria-hidden="true" class="size-4 rtl:rotate-180" />
    </slot>
  </component>
</template>
