<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { AnnouncementTitleProps } from "./types";

const props = withDefaults(defineProps<AnnouncementTitleProps>(), { as: "span" });
defineSlots<{
  /** The first words of the message. */
  default?: () => unknown;
}>();
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="announcement-title"
    :class="cn('font-medium', props.class)"
  >
    <slot />
  </Primitive>
</template>
