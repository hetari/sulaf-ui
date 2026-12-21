<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ToolbarSeparator, useForwardProps } from "reka-ui";

import { useActionBar } from "./context";
import type { ActionBarSeparatorProps } from "./types";

const props = defineProps<ActionBarSeparatorProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const { orientation } = useActionBar();
</script>

<template>
  <ToolbarSeparator
    v-bind="forwarded"
    data-slot="action-bar-separator"
    aria-hidden="true"
    :class="
      cn(
        'shrink-0 bg-border',
        orientation === 'vertical' ? 'h-px w-full' : 'h-6 w-px',
        // The selection is a row in both orientations, so its separator stays upright.
        'in-data-[slot=action-bar-selection]:h-4 in-data-[slot=action-bar-selection]:w-px',
        props.class,
      )
    "
  />
</template>
