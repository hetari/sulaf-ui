<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { AccordionRoot, useForwardPropsEmits } from "reka-ui";

import { provideShowMoreRootContext } from "./context";
import type { ShowMoreEmits, ShowMoreProps } from "./types";

const props = withDefaults(defineProps<ShowMoreProps>(), {
  threshold: 3,
  fade: false,
  disableAnimation: false,
  // Without this, a single item cannot close again.
  collapsible: true,
});
const emits = defineEmits<ShowMoreEmits>();

const forwarded = useForwardPropsEmits(
  reactiveOmit(props, "class", "disableAnimation", "fade", "threshold"),
  emits,
);

provideShowMoreRootContext(props);
</script>

<template>
  <AccordionRoot v-bind="forwarded" data-slot="show-more" :class="cn(props.class)">
    <slot />
  </AccordionRoot>
</template>
