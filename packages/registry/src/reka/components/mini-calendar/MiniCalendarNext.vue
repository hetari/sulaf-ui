<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";

import { useMiniCalendarContext } from "./context";
import type { MiniCalendarNextProps } from "./types";

const props = withDefaults(defineProps<MiniCalendarNextProps>(), {
  as: "button",
  variant: "ghost",
  size: "icon-sm",
});

defineSlots<{
  /** Replaces the arrow icon. */
  default?: () => unknown;
}>();

const { nextDisabled, page } = useMiniCalendarContext();
</script>

<template>
  <!-- No native `disabled`: at a limit the arrow would lose keyboard focus. -->
  <Button
    :as="as"
    :as-child="asChild"
    :variant="variant"
    :size="size"
    type="button"
    aria-label="Next days"
    :aria-disabled="nextDisabled || undefined"
    data-slot="mini-calendar-next"
    :class="
      cn(
        'aria-disabled:pointer-events-none aria-disabled:opacity-25 pointer-coarse:size-11',
        props.class,
      )
    "
    @click="page(1)"
  >
    <slot><ChevronRight aria-hidden="true" class="rtl:rotate-180" /></slot>
  </Button>
</template>
