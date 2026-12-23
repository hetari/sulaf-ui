<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnMounted } from "@vueuse/core";
import {
  DialogContent,
  DialogPortal,
  injectConfigProviderContext,
  injectDialogRootContext,
  useForwardPropsEmits,
} from "reka-ui";
import type { DialogContentEmits } from "reka-ui";
import { computed, onBeforeUpdate, useAttrs, useSlots } from "vue";

import { useFloatingPanel } from "./context";
import FloatingPanelResizeHandles from "./FloatingPanelResizeHandles.vue";
import type { FloatingPanelContentProps } from "./types";
import { useFloatingPanelStack } from "./useFloatingPanelStack";

defineOptions({ inheritAttrs: false });

const props = defineProps<FloatingPanelContentProps>();
const emit = defineEmits<DialogContentEmits>();

const forwardedAll = useForwardPropsEmits(
  reactiveOmit(props, "class", "to", "disablePortal"),
  emit,
);
// `Escape` is handled on the panel, so it closes the focused one, not the one opened last.
const forwarded = computed(() => {
  const { onEscapeKeyDown: _, ...rest } = forwardedAll.value as Record<string, unknown>;
  return rest;
});

const config = injectConfigProviderContext(null);
const { onOpenChange } = injectDialogRootContext();
const { rect, stage, resizable, gliding, dragging, closeOnEscape, disableAnimation, persisted } =
  useFloatingPanel();
const { zIndex, raise } = useFloatingPanelStack();

// A kept panel renders in the outlet, so this part only hands over what it got.
if (persisted) {
  const attrs = useAttrs();
  const slots = useSlots();
  const handOver = () => {
    if (persisted.panel.owner !== persisted.owner) return;
    persisted.panel.content = {
      bindings: {
        ...attrs,
        ...forwardedAll.value,
        class: props.class,
        to: props.to,
        disablePortal: props.disablePortal,
      },
      slot: slots.default,
    };
  };
  tryOnMounted(handOver);
  onBeforeUpdate(handOver);
}

function onEscape(event: KeyboardEvent) {
  if (event.defaultPrevented || !closeOnEscape.value) return;
  emit("escapeKeyDown", event);
  if (event.defaultPrevented) return;
  event.preventDefault();
  onOpenChange(false);
}
</script>

<template>
  <DialogPortal
    v-if="!persisted || persisted.inPlace.value"
    :to="props.to ?? config?.teleportTo?.value ?? 'body'"
    :disabled="props.disablePortal"
  >
    <!-- A title names the panel. Pass `aria-describedby` to add a description. -->
    <DialogContent
      :aria-describedby="undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      data-slot="floating-panel-content"
      :data-stage="stage"
      :data-dragging="dragging ? '' : undefined"
      :style="{
        zIndex,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        translate: `${rect.x}px ${rect.y}px`,
      }"
      :class="
        cn(
          'fixed top-0 left-0 flex flex-col overflow-hidden rounded-xl border border-transparent bg-popover text-popover-foreground shadow-lg ring-[0.5px] ring-foreground/10 [@media(max-resolution:1dppx)]:ring-1 outline-none', // rtl-ok
          'data-[stage=maximized]:rounded-none data-dragging:select-none',
          // A closing panel must not take clicks.
          'data-[state=closed]:pointer-events-none',
          !disableAnimation && [
            // Transitions, not keyframes: a panel that reopens while it leaves turns around.
            // With reduced motion only the fade stays.
            'transition-opacity duration-220 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[opacity,scale]',
            'starting:opacity-0 motion-safe:starting:scale-[0.97]',
            'data-[state=closed]:opacity-0 data-[state=closed]:duration-150 motion-safe:data-[state=closed]:scale-[0.97]',
            // `Presence` waits only for keyframes. `step-end` holds these still, so they only time the exit.
            'data-[state=closed]:animate-[exit_150ms_step-end] data-[state=closed]:fade-out-0',
            // Width and height animate here because a scale would stretch the text, and this is rare.
            gliding &&
              'motion-safe:transition-[opacity,scale,translate,width,height,border-radius] motion-safe:duration-240 motion-safe:ease-[cubic-bezier(0.77,0,0.175,1)]',
          ],
          props.class,
        )
      "
      @escape-key-down="$event.preventDefault()"
      @interact-outside="$event.preventDefault()"
      @keydown.esc="onEscape"
      @pointerdown.capture="raise"
      @focusin="raise"
    >
      <slot />
      <FloatingPanelResizeHandles v-if="resizable && stage === 'default'" />
    </DialogContent>
  </DialogPortal>
</template>
