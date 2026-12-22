<script setup lang="ts">
import { Badge } from "@sulaf/ui/components/ui/badge";
import { cn } from "@sulaf/ui/lib/utils";

import { useAnnouncementContext } from "./context";
import type { AnnouncementTagProps } from "./types";

const props = withDefaults(defineProps<AnnouncementTagProps>(), { as: "span", variant: "default" });
const slots = defineSlots<{
  /** The kind of news, such as New. */
  default?: () => unknown;
  /** What a press does, such as Read. It replaces the `action` prop. */
  action?: () => unknown;
}>();

const { disableAnimation } = useAnnouncementContext();
</script>

<template>
  <Badge
    :as="props.as"
    :variant="props.variant"
    data-slot="announcement-tag"
    :class="
      cn(
        'grid justify-items-center px-3 py-1',
        // The way back is shorter than the way in.
        !disableAnimation &&
          '*:motion-safe:transition-[translate,opacity] *:motion-safe:duration-150 *:motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] *:motion-safe:group-hover/announcement:duration-200 *:motion-safe:group-focus-visible/announcement:duration-200 *:motion-safe:group-has-[[data-slot=announcement-content]:focus-visible]/announcement:duration-200',
        props.class,
      )
    "
  >
    <span
      :class="
        cn(
          '[grid-area:1/1]',
          (props.action || slots.action) &&
            'group-hover/announcement:-translate-y-full group-hover/announcement:opacity-0 group-focus-visible/announcement:-translate-y-full group-focus-visible/announcement:opacity-0 group-has-[[data-slot=announcement-content]:focus-visible]/announcement:-translate-y-full group-has-[[data-slot=announcement-content]:focus-visible]/announcement:opacity-0',
        )
      "
    >
      <slot />
    </span>
    <span
      v-if="props.action || slots.action"
      aria-hidden="true"
      data-slot="announcement-tag-action"
      class="translate-y-full opacity-0 [grid-area:1/1] group-hover/announcement:translate-y-0 group-hover/announcement:opacity-100 group-focus-visible/announcement:translate-y-0 group-focus-visible/announcement:opacity-100 group-has-[[data-slot=announcement-content]:focus-visible]/announcement:translate-y-0 group-has-[[data-slot=announcement-content]:focus-visible]/announcement:opacity-100"
    >
      <slot name="action">{{ props.action }}</slot>
    </span>
  </Badge>
</template>
