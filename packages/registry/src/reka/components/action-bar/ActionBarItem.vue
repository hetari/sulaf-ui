<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ToolbarButton, useForwardProps } from "reka-ui";

import { useActionBar } from "./context";
import type { ActionBarItemEmits, ActionBarItemProps } from "./types";

const props = withDefaults(defineProps<ActionBarItemProps>(), {
  variant: "secondary",
  size: "sm",
});
const emit = defineEmits<ActionBarItemEmits>();

const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "size", "as", "asChild"));
const { orientation, close } = useActionBar();

function onClick(event: MouseEvent) {
  emit("select", event);
  if (!event.defaultPrevented) close();
}
</script>

<template>
  <ToolbarButton v-bind="forwarded" as-child>
    <Button
      :as="props.as"
      :as-child="props.asChild"
      type="button"
      data-slot="action-bar-item"
      :variant="props.variant"
      :size="props.size"
      :class="
        cn(
          'pointer-coarse:min-h-11 pointer-coarse:min-w-11',
          orientation === 'vertical' && 'w-full justify-start',
          props.class,
        )
      "
      @click="onClick"
    >
      <slot />
    </Button>
  </ToolbarButton>
</template>
