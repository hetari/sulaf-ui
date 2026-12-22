<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { useAnnouncementContext } from "./context";
import type { AnnouncementArrowProps } from "./types";

const props = withDefaults(defineProps<AnnouncementArrowProps>(), { as: "span" });
defineSlots<{
  /** Your own icon in place of the arrow. */
  default?: () => unknown;
}>();

// `null` keeps the arrow usable outside an `Announcement`.
const context = useAnnouncementContext(null);
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="announcement-arrow"
    aria-hidden="true"
    :class="
      cn(
        'shrink-0 opacity-70 rtl:rotate-180 [&_svg]:size-4',
        !context?.disableAnimation.value &&
          'motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover/announcement:translate-x-0.5 motion-safe:group-hover/announcement:duration-200 motion-safe:group-focus-visible/announcement:translate-x-0.5 motion-safe:group-focus-visible/announcement:duration-200 motion-safe:group-has-[[data-slot=announcement-content]:focus-visible]/announcement:translate-x-0.5 motion-safe:group-has-[[data-slot=announcement-content]:focus-visible]/announcement:duration-200 motion-safe:rtl:group-hover/announcement:-translate-x-0.5 motion-safe:rtl:group-focus-visible/announcement:-translate-x-0.5 motion-safe:rtl:group-has-[[data-slot=announcement-content]:focus-visible]/announcement:-translate-x-0.5',
        props.class,
      )
    "
  >
    <slot><ArrowRight /></slot>
  </Primitive>
</template>
