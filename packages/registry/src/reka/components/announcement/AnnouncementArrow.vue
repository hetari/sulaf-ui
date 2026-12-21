<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { AnnouncementArrowProps } from "./types";

const props = withDefaults(defineProps<AnnouncementArrowProps>(), { as: "span" });
defineSlots<{
  /** Your own icon in place of the arrow. */
  default?: () => unknown;
}>();
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="announcement-arrow"
    aria-hidden="true"
    :class="
      cn(
        'shrink-0 opacity-70 transition-transform duration-300 group-hover/announcement:translate-x-0.5 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover/announcement:-translate-x-0.5 [&_svg]:size-4',
        props.class,
      )
    "
  >
    <slot><ArrowRight /></slot>
  </Primitive>
</template>
