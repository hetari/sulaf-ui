<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { DialogClose, useForwardProps } from "reka-ui";

import type { FloatingPanelCloseProps } from "./types";

const props = withDefaults(defineProps<FloatingPanelCloseProps>(), {
  variant: "ghost",
  size: "icon-sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "size", "as", "asChild"));
</script>

<template>
  <DialogClose v-bind="forwarded" as-child>
    <Button
      :as="props.as"
      :as-child="props.asChild"
      type="button"
      aria-label="Close"
      data-slot="floating-panel-close"
      :variant="props.variant"
      :size="props.size"
      :class="cn('pointer-coarse:size-11', props.class)"
    >
      <slot><X /></slot>
    </Button>
  </DialogClose>
</template>
