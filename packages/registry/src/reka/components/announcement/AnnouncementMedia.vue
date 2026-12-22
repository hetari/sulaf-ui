<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { AnnouncementMediaProps } from "./types";

const props = withDefaults(defineProps<AnnouncementMediaProps>(), { as: "span" });
defineSlots<{
  /** Round marks that overlap. Use `Avatar` for each one. */
  default?: () => unknown;
}>();
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="announcement-media"
    :class="
      cn(
        'flex shrink-0 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:size-7 *:data-[slot=avatar]:ring-card *:data-[slot=avatar]:text-foreground *:data-[slot=avatar]:not-first:-ms-2 [&_svg]:size-4',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
