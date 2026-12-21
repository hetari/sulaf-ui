<script setup lang="ts">
import { Check } from "@lucide/vue";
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
const { selectedText, refresh, copied, showCopied, disableAnimation } = useSelectionToolbar();

async function onClick(event: MouseEvent) {
  emit("select", selectedText.value, event);
  if (props.command) await runSelectionCommand(props.command, selectedText.value);
  if (props.command === "copy") showCopied();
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
      :class="
        cn(
          'duration-150 ease-out motion-safe:transition-[color,background-color,box-shadow,scale] motion-safe:active:scale-[0.97]',
          props.class,
        )
      "
      @mousedown.prevent
      @click="onClick"
    >
      <span
        v-if="props.command === 'copy' && !props.asChild"
        class="inline-grid place-items-center *:[grid-area:1/1]"
      >
        <!-- Both stay mounted, so a swap can turn around. -->
        <span
          v-for="(shown, name) in { label: !copied, check: copied }"
          :key="name"
          :class="
            cn(
              'inline-flex items-center gap-2',
              !shown && 'opacity-0',
              !disableAnimation && [
                'ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[opacity,scale,filter] motion-reduce:transition-opacity',
                shown ? 'duration-200' : 'duration-140 motion-safe:scale-50 motion-safe:blur-[3px]',
              ],
            )
          "
        >
          <Check v-if="name === 'check'" aria-hidden="true" />
          <slot v-else />
        </span>
      </span>
      <slot v-else />
    </Button>
  </ToolbarButton>
</template>
