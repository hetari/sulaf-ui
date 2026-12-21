<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { AnnouncementDescriptionProps } from "./types";

const props = withDefaults(defineProps<AnnouncementDescriptionProps>(), { as: "span" });
defineSlots<{
  /** The rest of the message. */
  default?: () => unknown;
}>();
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="announcement-description"
    :class="
      cn(
        'text-muted-foreground group-data-filled/announcement:text-primary-foreground',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
