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
        // Muted text is under 4.5:1 on the grey fills and over the ASCII field.
        'text-muted-foreground group-data-filled/announcement:text-inherit group-data-[variant=secondary]/announcement:text-inherit group-has-data-[slot=announcement-ascii]/announcement:text-inherit [a[data-slot=announcement]:hover_&]:text-inherit',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
