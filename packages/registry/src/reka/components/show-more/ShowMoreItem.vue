<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { AccordionItem, useForwardProps } from "reka-ui";
import { reactive } from "vue";

import { provideShowMoreItemContext } from "./context";
import type { ShowMoreItemProps } from "./types";

const props = defineProps<ShowMoreItemProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const item = reactive({ isTruncated: false });
provideShowMoreItemContext(item);
</script>

<template>
  <AccordionItem
    v-slot="{ open }"
    v-bind="forwarded"
    data-slot="show-more-item"
    :class="cn(props.class)"
  >
    <slot :open="open" :is-truncated="item.isTruncated" />
  </AccordionItem>
</template>
