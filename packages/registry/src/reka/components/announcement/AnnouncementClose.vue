<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";

import { useAnnouncementContext } from "./context";
import type { AnnouncementCloseProps } from "./types";

const props = withDefaults(defineProps<AnnouncementCloseProps>(), {
  as: "button",
  label: "Dismiss",
  variant: "ghost",
  size: "icon-sm",
});
defineSlots<{
  /** Your own icon in place of the cross. */
  default?: () => unknown;
}>();

const { close } = useAnnouncementContext();
</script>

<template>
  <Button
    :as="props.as"
    :as-child="props.asChild"
    type="button"
    :variant="props.variant"
    :size="props.size"
    data-slot="announcement-close"
    :aria-label="props.label"
    :class="
      cn(
        'relative z-10 rounded-full text-muted-foreground group-has-data-[slot=announcement-ascii]/announcement:text-inherit focus-visible:outline-hidden pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5 group-data-filled/announcement:text-inherit group-data-filled/announcement:focus-visible:ring-current/80 group-data-filled/announcement:hover:bg-current/10 group-data-filled/announcement:hover:text-inherit dark:group-data-filled/announcement:hover:bg-current/10',
        props.class,
      )
    "
    @click="close"
  >
    <slot><X /></slot>
  </Button>
</template>
