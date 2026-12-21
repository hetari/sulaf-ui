<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";

import { useAnnouncementContext } from "./context";
import type { AnnouncementCloseProps } from "./types";

const props = withDefaults(defineProps<AnnouncementCloseProps>(), {
  as: "button",
  label: "Dismiss",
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
    variant="ghost"
    size="icon-sm"
    data-slot="announcement-close"
    :aria-label="props.label"
    :class="
      cn(
        'relative z-10 rounded-full text-muted-foreground group-data-filled/announcement:text-primary-foreground',
        props.class,
      )
    "
    @click="close"
  >
    <slot><X /></slot>
  </Button>
</template>
