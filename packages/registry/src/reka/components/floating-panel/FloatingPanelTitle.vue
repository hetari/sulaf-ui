<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { DialogTitle, useForwardProps } from "reka-ui";

import type { FloatingPanelTitleProps } from "./types";

const props = defineProps<FloatingPanelTitleProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <DialogTitle
    v-bind="forwarded"
    data-slot="floating-panel-title"
    :class="cn('me-auto truncate text-sm font-medium', props.class)"
  >
    <slot />
  </DialogTitle>
</template>
