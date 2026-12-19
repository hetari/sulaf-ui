<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { LinkOverlayProps } from "./types";

// `static` lets the `before` layer stretch to `LinkBox`, not to the link.

const props = withDefaults(defineProps<LinkOverlayProps>(), { as: "a" });
defineSlots<{
  /** The text of the link, such as the card title. */
  default?: () => unknown;
}>();
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="link-overlay"
    :class="cn('static outline-hidden before:absolute before:inset-0', props.class)"
  >
    <slot />
  </Primitive>
</template>
