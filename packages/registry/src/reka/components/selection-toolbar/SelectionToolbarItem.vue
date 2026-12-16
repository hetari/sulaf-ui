<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ToolbarButton, useForwardProps } from "reka-ui";

import type { SelectionToolbarItemEmits, SelectionToolbarItemProps } from "./types";
import { runSelectionCommand } from "./useSelectionCommand";
import { useSelectionToolbar } from "./useSelectionToolbar";

const props = withDefaults(defineProps<SelectionToolbarItemProps>(), {
  variant: "ghost",
  size: "icon-sm",
});
const emit = defineEmits<SelectionToolbarItemEmits>();

const forwarded = useForwardProps(
  reactiveOmit(props, "class", "variant", "size", "as", "asChild", "command"),
);
const { selectedText, refresh } = useSelectionToolbar();

async function onClick(event: MouseEvent) {
  emit("select", selectedText.value, event);
  if (props.command) await runSelectionCommand(props.command, selectedText.value);
  // The action may change the text, so measure the selection again.
  refresh();
}
</script>

<template>
  <ToolbarButton v-bind="forwarded" as-child>
    <!-- Stop the mouse from moving focus, so the text stays selected. -->
    <Button
      :as="props.as"
      :as-child="props.asChild"
      type="button"
      data-slot="selection-toolbar-item"
      :variant="props.variant"
      :size="props.size"
      :class="cn(props.class)"
      @mousedown.prevent
      @click="onClick"
    >
      <slot />
    </Button>
  </ToolbarButton>
</template>
