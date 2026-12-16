<script setup lang="ts">
import { Popover, PopoverAnchor, PopoverContent } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useVModel } from "@vueuse/core";
import { ToolbarRoot, useForwardProps } from "reka-ui";
import { computed, provide, useTemplateRef } from "vue";
import type { Ref } from "vue";

import { SELECTION_TOOLBAR_KEY } from "./context";
import type { SelectionToolbarEmits, SelectionToolbarProps } from "./types";
import { useSelectionToolbarState } from "./useSelectionToolbarState";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<SelectionToolbarProps>(), {
  open: undefined,
  side: "top",
  sideOffset: 8,
  focusShortcut: "Alt+F10",
});
const emit = defineEmits<SelectionToolbarEmits>();

// Uncontrolled until the parent passes `open`.
const open = useVModel(props, "open", emit, { passive: true, defaultValue: false }) as Ref<boolean>;
const toolbar = useTemplateRef("toolbar");

const { selectedText, reference, close, dismiss, refresh } = useSelectionToolbarState({
  open,
  container: () => props.container,
  content: () => toolbar.value,
  focusShortcut: () => props.focusShortcut,
  onSelectionChange: (text) => emit("selectionChange", text),
});

provide(SELECTION_TOOLBAR_KEY, { selectedText, open, refresh });

const contentProps = useForwardProps(
  reactiveOmit(props, "class", "open", "container", "focusShortcut", "dir", "loop"),
);
const keyShortcuts = computed(() => props.focusShortcut || undefined);
</script>

<template>
  <Popover v-model:open="open" :modal="false">
    <PopoverAnchor :reference="reference ?? undefined" class="hidden" />
    <PopoverContent
      data-slot="selection-toolbar"
      v-bind="{ ...$attrs, ...contentProps }"
      :class="cn('w-auto p-1', props.class)"
      @open-auto-focus.prevent
      @close-auto-focus.prevent
      @escape-key-down.prevent="dismiss"
      @pointer-down-outside="close({ restore: false })"
    >
      <ToolbarRoot
        ref="toolbar"
        :dir="props.dir"
        :loop="props.loop"
        aria-label="Text formatting toolbar"
        :aria-keyshortcuts="keyShortcuts"
        class="flex items-center gap-1"
      >
        <slot :selected-text="selectedText" />
      </ToolbarRoot>
    </PopoverContent>
  </Popover>
</template>
