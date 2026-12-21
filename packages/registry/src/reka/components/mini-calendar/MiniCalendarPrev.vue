<script setup lang="ts">
import { ChevronLeft } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";

import { useMiniCalendarContext } from "./context";
import type { MiniCalendarPrevProps } from "./types";

const props = withDefaults(defineProps<MiniCalendarPrevProps>(), {
  as: "button",
  variant: "ghost",
  size: "icon-sm",
});

defineSlots<{
  /** Replaces the arrow icon. */
  default?: () => unknown;
}>();

const { prevDisabled, page } = useMiniCalendarContext();
</script>

<template>
  <!-- No native `disabled`: at a limit the arrow would lose keyboard focus. -->
  <Button
    :as="as"
    :as-child="asChild"
    :variant="variant"
    :size="size"
    type="button"
    aria-label="Previous days"
    :aria-disabled="prevDisabled || undefined"
    data-slot="mini-calendar-prev"
    :class="
      cn(
        'aria-disabled:pointer-events-none aria-disabled:opacity-25 pointer-coarse:size-11',
        props.class,
      )
    "
    @click="page(-1)"
  >
    <slot><ChevronLeft aria-hidden="true" class="rtl:rotate-180" /></slot>
  </Button>
</template>
