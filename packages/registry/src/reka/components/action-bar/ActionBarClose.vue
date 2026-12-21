<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ToolbarButton, useForwardProps } from "reka-ui";

import { useActionBar } from "./context";
import type { ActionBarCloseProps } from "./types";

const props = withDefaults(defineProps<ActionBarCloseProps>(), {
  variant: "ghost",
  size: "icon-xs",
});

const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "size", "as", "asChild"));
const { close } = useActionBar();

function onClick(event: MouseEvent) {
  if (!event.defaultPrevented) close();
}
</script>

<template>
  <!-- In the toolbar's arrow key group, or Tab skips it. The label sits here so yours can replace it. -->
  <ToolbarButton aria-label="Close" v-bind="forwarded" as-child>
    <Button
      :as="props.as"
      :as-child="props.asChild"
      type="button"
      data-slot="action-bar-close"
      :variant="props.variant"
      :size="props.size"
      :class="
        cn('pointer-coarse:size-11 in-data-[slot=action-bar-selection]:rounded-full', props.class)
      "
      @click="onClick"
    >
      <slot><X /></slot>
    </Button>
  </ToolbarButton>
</template>
