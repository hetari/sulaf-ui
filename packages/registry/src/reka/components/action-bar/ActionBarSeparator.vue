<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ToolbarSeparator, useForwardProps } from "reka-ui";

import type { ActionBarSeparatorProps } from "./types";
import { useActionBar } from "./useActionBar";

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
      cn('shrink-0 bg-border', orientation === 'vertical' ? 'h-px w-full' : 'h-6 w-px', props.class)
    "
  />
</template>
