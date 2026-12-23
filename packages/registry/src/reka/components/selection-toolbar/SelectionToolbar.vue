<script setup lang="ts">
import { Popover, PopoverAnchor, PopoverContent } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, refAutoReset } from "@vueuse/core";
import { ToolbarRoot, useForwardProps } from "reka-ui";
import { computed, provide, toRef, useTemplateRef, watch } from "vue";

import { SELECTION_TOOLBAR_KEY } from "./context";
import type { SelectionToolbarEmits, SelectionToolbarProps } from "./types";
import { useSelectionToolbarState } from "./useSelectionToolbarState";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<SelectionToolbarProps>(), {
  side: "top",
  sideOffset: 8,
  focusShortcut: "Alt+F10",
});
const emit = defineEmits<SelectionToolbarEmits>();

// Uncontrolled until the parent passes `open`.
const open = defineModel<boolean>("open", { default: false });
const toolbar = useTemplateRef("toolbar");

const { selectedText, reference, close, dismiss, refresh } = useSelectionToolbarState({
  open,
  container: () => props.container,
  content: () => toolbar.value,
  focusShortcut: () => props.focusShortcut,
  onSelectionChange: (text) => emit("selectionChange", text),
});

const copied = refAutoReset(false, 1500);
// Not on an empty text: the toolbar then fades out, and the check mark must not swap back in it.
watch(selectedText, (text) => {
  if (text) copied.value = false;
});

provide(SELECTION_TOOLBAR_KEY, {
  selectedText,
  open,
  refresh,
  copied,
  showCopied: () => (copied.value = true),
  disableAnimation: toRef(() => props.disableAnimation),
});

const contentProps = useForwardProps(
  reactiveOmit(
    props,
    "class",
    "open",
    "container",
    "focusShortcut",
    "dir",
    "loop",
    "disableAnimation",
  ),
);
const keyShortcuts = computed(() => props.focusShortcut || undefined);
</script>

<template>
  <Popover v-model:open="open" :modal="false">
    <PopoverAnchor :reference="reference ?? undefined" class="hidden" />
    <PopoverContent
      data-slot="selection-toolbar"
      v-bind="{ ...$attrs, ...contentProps }"
      :class="
        cn(
          'w-auto rounded-xl border-transparent p-2 shadow-lg ring-[0.5px] ring-foreground/10 [@media(max-resolution:1dppx)]:ring-1 data-[state=closed]:pointer-events-none',
          // Rises from the selection, and goes back to it faster than it came.
          'ease-[cubic-bezier(0.16,1,0.3,1)] animation-duration-160 data-[state=closed]:animation-duration-100',
          'data-[side=bottom]:slide-out-to-top-1 data-[side=top]:slide-out-to-bottom-1',
          'data-[side=left]:slide-out-to-right-1 data-[side=right]:slide-out-to-left-1' /* rtl-ok: follows the physical side */,
          // Reduced motion keeps the fade and drops the zoom and slide.
          'motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]! motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-exit-translate-x:0]! motion-reduce:[--tw-exit-translate-y:0]!',
          props.disableAnimation && 'animate-none!',
          props.class,
        )
      "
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
      <!-- Outside the button, because screen readers skip live text inside one. -->
      <span role="status" class="sr-only">{{ copied ? "Copied" : "" }}</span>
    </PopoverContent>
  </Popover>
</template>
