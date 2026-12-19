<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { LinkBoxProps } from "./types";

const props = withDefaults(defineProps<LinkBoxProps>(), { as: "div" });
defineSlots<{
  /** The card content, with one `LinkOverlay` in it. */
  default?: () => unknown;
}>();
</script>

<template>
  <!-- Other controls sit above the stretched link. `:where` lets their own classes win. -->
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="link-box"
    :class="
      cn(
        'relative',
        'has-[[data-slot=link-overlay]:focus-visible]:ring-3 has-[[data-slot=link-overlay]:focus-visible]:ring-ring/50',
        '[:where(&_:is(a[href],button,input,select,textarea,label,summary,[tabindex]):not([data-slot=link-overlay]))]:relative',
        '[:where(&_:is(a[href],button,input,select,textarea,label,summary,[tabindex]):not([data-slot=link-overlay]))]:z-1',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
