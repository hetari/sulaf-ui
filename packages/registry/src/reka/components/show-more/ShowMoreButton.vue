<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { AccordionTrigger, useForwardProps } from "reka-ui";

import { useShowMoreItemContext } from "./context";
import type { ShowMoreButtonProps } from "./types";

const props = defineProps<ShowMoreButtonProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const item = useShowMoreItemContext();
</script>

<template>
  <AccordionTrigger v-if="item.isTruncated" as-child>
    <Button v-bind="forwarded" data-slot="show-more-button" :class="cn(props.class)">
      <slot />
    </Button>
  </AccordionTrigger>
</template>
