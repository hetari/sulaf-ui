<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ToolbarSeparator, useForwardProps } from "reka-ui";

import type { SelectionToolbarSeparatorProps } from "./types";

const props = defineProps<SelectionToolbarSeparatorProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ToolbarSeparator
    data-slot="selection-toolbar-separator"
    v-bind="forwarded"
    :class="cn('mx-0.5 h-6 w-px shrink-0 bg-border', props.class)"
  />
</template>
