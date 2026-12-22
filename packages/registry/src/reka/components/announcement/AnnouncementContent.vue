<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { AnnouncementContentProps } from "./types";

const props = withDefaults(defineProps<AnnouncementContentProps>(), { as: "span" });
defineSlots<{
  /** The title and the description. */
  default?: () => unknown;
}>();
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="announcement-content"
    :class="
      cn(
        'min-w-0 sm:truncate [a&]:outline-hidden pointer-coarse:[a&]:after:-inset-px [a&]:after:absolute [a&]:after:inset-0 [a&]:after:rounded-[inherit]',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
